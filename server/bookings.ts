import { createHmac, timingSafeEqual } from 'crypto';
import type { Express, Request, Response } from 'express';
import { BARBERS, SERVICES } from '../src/data/barbershopData.ts';

// Cholpon-Ata is UTC+6 all year round.
const STUDIO_UTC_OFFSET = '+06:00';
const MAX_DAYS_AHEAD = 8;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_MESSAGES = 30;

// The limit is shared by all visitors: behind a proxy every request can appear
// to come from one IP, and this only needs to stop the chat from being flooded.
let sentAt: number[] = [];

function takeRateSlot(): boolean {
  const now = Date.now();
  sentAt = sentAt.filter((time) => now - time < RATE_WINDOW_MS);
  if (sentAt.length >= RATE_MAX_MESSAGES) return false;
  sentAt.push(now);
  return true;
}

function getTelegramConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  return token && chatId ? { token, chatId } : null;
}

type TelegramConfig = NonNullable<ReturnType<typeof getTelegramConfig>>;

async function sendTelegramMessage(
  config: TelegramConfig,
  text: string,
  replyTo?: number
): Promise<number> {
  const response = await fetch(
    `https://api.telegram.org/bot${config.token}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: config.chatId,
        text,
        ...(replyTo && {
          reply_parameters: {
            message_id: replyTo,
            allow_sending_without_reply: true,
          },
        }),
      }),
      signal: AbortSignal.timeout(10_000),
    }
  );
  const data = (await response.json()) as {
    ok: boolean;
    description?: string;
    result?: { message_id: number };
  };
  if (!data.ok || !data.result) {
    throw new Error(data.description ?? `Telegram returned HTTP ${response.status}`);
  }
  return data.result.message_id;
}

// Lets only the browser that made a booking cancel it, without a database.
function signCancellation(config: TelegramConfig, messageId: number, summary: string) {
  return createHmac('sha256', config.token)
    .update(`${messageId}\n${summary}`)
    .digest('hex');
}

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === 'string'
    ? value.replace(/\s+/g, ' ').trim().slice(0, maxLength)
    : '';
}

async function handleCreate(req: Request, res: Response) {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const service = SERVICES.find((item) => item.id === body.serviceId);
  const barber = BARBERS.find((item) => item.id === body.barberId);
  const code = cleanText(body.code, 20);
  const date = cleanText(body.dateIso, 10);
  const time = cleanText(body.time, 5);
  const name = cleanText(body.clientName, 80);
  const phone = cleanText(body.clientPhone, 30);
  const phoneDigits = phone.replace(/\D/g, '');
  const startsAt =
    /^\d{4}-\d{2}-\d{2}$/.test(date) && /^\d{2}:\d{2}$/.test(time)
      ? Date.parse(`${date}T${time}:00${STUDIO_UTC_OFFSET}`)
      : NaN;

  if (
    !service ||
    !barber ||
    !/^KB-\d{4}$/.test(code) ||
    name.length < 2 ||
    phoneDigits.length < 9 ||
    phoneDigits.length > 15 ||
    Number.isNaN(startsAt) ||
    startsAt > Date.now() + MAX_DAYS_AHEAD * 24 * 60 * 60 * 1000
  ) {
    res.status(400).json({ error: 'invalid_booking' });
    return;
  }
  if (startsAt < Date.now()) {
    res.status(400).json({ error: 'slot_past' });
    return;
  }

  const config = getTelegramConfig();
  if (!config) {
    console.error('Booking rejected: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set.');
    res.status(503).json({ error: 'not_configured' });
    return;
  }
  if (!takeRateSlot()) {
    res.status(429).json({ error: 'too_many_requests' });
    return;
  }

  const [year, month, day] = date.split('-');
  const summary = `${code} · ${day}.${month}.${year} ${time}`;
  const text = [
    `✂️ Новая запись ${summary}`,
    '',
    `Услуга: ${service.title.ru} (${service.durationMin} мин, ${service.priceKgs} сом)`,
    `Мастер: ${barber.name.ru}${body.anyBarber === true ? ' (клиенту подойдёт любой)' : ''}`,
    `Клиент: ${name}`,
    `Телефон: ${phone}`,
  ].join('\n');

  try {
    const messageId = await sendTelegramMessage(config, text);
    res.status(201).json({
      cancellation: {
        messageId,
        summary,
        token: signCancellation(config, messageId, summary),
      },
    });
  } catch (err) {
    console.error('Booking was not delivered:', err instanceof Error ? err.message : err);
    res.status(502).json({ error: 'delivery_failed' });
  }
}

async function handleCancel(req: Request, res: Response) {
  const config = getTelegramConfig();
  if (!config) {
    res.status(503).json({ error: 'not_configured' });
    return;
  }

  const { messageId, summary, token } = (req.body ?? {}) as Record<string, unknown>;
  if (
    typeof messageId !== 'number' ||
    typeof summary !== 'string' ||
    typeof token !== 'string'
  ) {
    res.status(400).json({ error: 'invalid_cancellation' });
    return;
  }
  const expected = Buffer.from(signCancellation(config, messageId, summary));
  const received = Buffer.from(token);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    res.status(403).json({ error: 'invalid_cancellation' });
    return;
  }
  if (!takeRateSlot()) {
    res.status(429).json({ error: 'too_many_requests' });
    return;
  }

  try {
    await sendTelegramMessage(config, `❌ Клиент отменил запись ${summary}`, messageId);
    res.json({ ok: true });
  } catch (err) {
    console.error('Cancellation was not delivered:', err instanceof Error ? err.message : err);
    res.status(502).json({ error: 'delivery_failed' });
  }
}

export function registerBookingRoutes(app: Express) {
  app.post('/api/bookings', handleCreate);
  app.post('/api/bookings/cancel', handleCancel);
}
