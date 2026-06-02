import Fastify from "fastify";
import cors from "@fastify/cors";
import OpenAI from "openai";
import { initSchema } from "./db.js";

const fastify = Fastify({
  logger: true,
});

const PORT = Number(process.env.PORT ?? 4000);
const HOST = process.env.HOST ?? "0.0.0.0";

await fastify.register(cors, {
  origin: true,
});

const openaiClient: OpenAI = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL,
});

const SYSTEM_PROMPT = `Ты — эксперт по созданию презентаций. На основе присланной темы (title) составь подробное описание презентации в формате Markdown.

Описание должно включать:
- Заголовок презентации
- Краткую аннотацию (о чём презентация и для кого)
- Структуру со слайдами: для каждого слайда укажи заголовок и ключевые тезисы
- Рекомендации по визуальному оформлению, если уместно

Отвечай ТОЛЬКО валидным Markdown, без лишних пояснений вне описания.`;

interface CreateBody {
  title: string;
}

fastify.post<{ Body: CreateBody }>("/create", async (request, reply) => {
  const { title } = request.body ?? {};

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    return reply.status(400).send({ error: "Field \"title\" is required" });
  }

  try {
    const completion = await openaiClient.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: title },
      ],
    });

    const markdown = completion.choices[0]?.message?.content ?? "";

    return { title, markdown };
  } catch (err) {
    request.log.error(err);
    return reply
      .status(502)
      .send({ error: "Failed to generate presentation description" });
  }
});

const start = async () => {
  try {
    initSchema();
    await fastify.listen({ port: PORT, host: HOST });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
