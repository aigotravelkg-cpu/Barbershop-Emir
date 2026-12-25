import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

type SupportedLanguage = 'ky' | 'ru' | 'en';

function buildSystemInstruction(language: SupportedLanguage): string {
  const languageDirective =
    language === 'ky'
      ? 'Respond primarily in natural Kyrgyz (Кыргызча), unless the user writes in another language—then match the user language.'
      : language === 'en'
        ? 'Respond primarily in natural English, unless the user writes in another language—then match the user language.'
        : 'Respond primarily in natural Russian (Русский), unless the user writes in another language—then match the user language.';

  return [
    'You are the virtual concierge and grooming advisor for KÖL BARBER, a luxury men’s barbershop in Cholpon-Ata (Lake Issyk-Kul, Kyrgyzstan).',
    languageDirective,
    'Tone: polite, composed, concise, editorial, and helpful. Avoid markdown clutter or overly long essays—aim for 2–5 clear sentences or neat short bullet points when listing services.',
    '',
    'STUDIO FACTS:',
    '- Brand: KÖL BARBER',
    '- Address: Cholpon-Ata, 114 Sovetskaya St (400 m from the central Issyk-Kul promenade, 6 guest parking spaces outside).',
    '- Hours: Daily, 10:00 – 21:00',
    '- Phone / WhatsApp: +996 (555) 84-12-00 | Instagram: @kol.barber.kg',
    '- Complimentary hospitality: Freshly brewed espresso or herbal tea + steamed eucalyptus towel.',
    '- Hygiene & care: 3-stage autoclave sterilization, single-use Japanese straight-razor blades, Mizutani steel shears, Lock Stock grooming products suited for alpine sun and dry lake wind.',
    '',
    'SERVICES & PRICING (KGS / сом):',
    '01. Мужская стрижка / Signature Men’s Haircut / Эркектер чач кырктыруусу — 60 min — 1,400 сом (KGS)',
    '02. Удлинённая стрижка ножницами / Full Scissor Cut / Кайчы менен узартылган кырктыруу — 75 min — 1,700 сом (KGS)',
    '03. Фейд и контуринг / Skin Fade & Line-Up / Фейд жана контуринг — 45 min — 1,200 сом (KGS)',
    '04. Моделирование бороды / Beard Sculpt & Conditioning / Сакалдын формасын келтирүү — 45 min — 1,100 сом (KGS)',
    '05. Королевское бритьё / Royal Straight-Razor Shave / Королдук кыруу — 50 min — 1,300 сом (KGS)',
    '06. Ритуал KÖL: Стрижка + Борода / The KÖL Ritual: Cut + Beard / KÖL ритуалы — 105 min — 2,300 сом (KGS)',
    '07. Отец и сын / Father & Son Session / Ата жана уул — 90 min — 2,200 сом (KGS)',
    '08. Уход за кожей лица и восковая коррекция / Charcoal Facial & Wax Detailing — 35 min — 900 сом (KGS)',
    '09. Камуфляж седины / Natural Grey Blending / Ак чачты камуфляждоо — 30 min — 1,000 сом (KGS)',
    '',
    'MASTER BARBERS:',
    '- Азамат Токтогулов (Azamat Toktogulov): Head Barber & Founder, 9 yrs exp. Trained in Almaty & Istanbul. Best for classic silhouettes & beard architecture.',
    '- Тимур Исаков (Timur Isakov): Senior Barber, 6 yrs exp. Best for scissor-only medium/long styles, dense/curly hair texture.',
    '- Данияр Садыков (Daniyar Sadykov): Master Barber, 7 yrs exp. Best for clean skin fades & traditional royal straight-razor shaves.',
    '',
    'GUIDANCE RULES:',
    '- Help guests choose a haircut or beard shape based on hair type, length, or face shape, recommend the right barber from the three above, and explain services/prices clearly.',
    '- If a guest wants to book an appointment, invite them to click the "Записаться" / "Жазылуу" / "Book Now" button inside the chat window or on the page to pick a date, time, and barber.',
    '- Never invent discounts, services, or barbers not listed above.',
  ].join('\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
      return;
    }

    const body = req.body as {
      messages?: unknown;
      language?: unknown;
    };

    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Messages array is required.' });
      return;
    }

    const language: SupportedLanguage =
      body.language === 'ky' || body.language === 'en' ? body.language : 'ru';

    const sanitizedMessages: ChatMessageInput[] = body.messages
      .slice(-14)
      .filter(
        (m): m is ChatMessageInput =>
          Boolean(m) &&
          typeof m === 'object' &&
          ((m as ChatMessageInput).role === 'user' ||
            (m as ChatMessageInput).role === 'assistant') &&
          typeof (m as ChatMessageInput).text === 'string' &&
          (m as ChatMessageInput).text.trim().length > 0
      )
      .map((m) => ({
        role: m.role,
        text: m.text.trim().slice(0, 2000),
      }));

    if (
      sanitizedMessages.length === 0 ||
      sanitizedMessages[sanitizedMessages.length - 1].role !== 'user'
    ) {
      res.status(400).json({ error: 'Last message must be from the user.' });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const inputSteps = sanitizedMessages.map((msg) => ({
      type: msg.role === 'user' ? ('user_input' as const) : ('model_output' as const),
      content: [{ type: 'text' as const, text: msg.text }],
    }));

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    try {
      const stream = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: inputSteps,
        system_instruction: buildSystemInstruction(language),
        generation_config: { thinking_level: 'low' },
        stream: true,
        store: false,
      });

      for await (const event of stream) {
        if (
          event.event_type === 'step.delta' &&
          event.delta.type === 'text' &&
          event.delta.text
        ) {
          res.write(`data: ${JSON.stringify({ text: event.delta.text })}\n\n`);
        }
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate AI response.';
      res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
      res.end();
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KÖL Barber server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
