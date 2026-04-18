import { z } from 'zod';

const urlSchema = z.string().url();
const nonEmpty = z.string().min(1);

export const clientEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: urlSchema,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: nonEmpty,
  NEXT_PUBLIC_APP_URL: urlSchema.default('http://localhost:3000'),
  NEXT_PUBLIC_SENTRY_DSN: urlSchema.optional(),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().optional(),
  NEXT_PUBLIC_POSTHOG_HOST: urlSchema.default('https://app.posthog.com'),
});

export const serverEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  SUPABASE_SERVICE_ROLE_KEY: nonEmpty,
  SUPABASE_DB_URL: urlSchema,

  ANTHROPIC_API_KEY: nonEmpty,
  OPENAI_API_KEY: nonEmpty,

  INNGEST_EVENT_KEY: nonEmpty,
  INNGEST_SIGNING_KEY: nonEmpty,

  EVOLUTION_API_URL: urlSchema,
  EVOLUTION_API_KEY: nonEmpty,
  EVOLUTION_WEBHOOK_SECRET: nonEmpty,

  SENTRY_DSN: urlSchema.optional(),
  SENTRY_AUTH_TOKEN: z.string().optional(),

  LANGFUSE_PUBLIC_KEY: z.string().optional(),
  LANGFUSE_SECRET_KEY: z.string().optional(),
  LANGFUSE_HOST: urlSchema.default('https://cloud.langfuse.com'),

  AXIOM_TOKEN: z.string().optional(),
  AXIOM_DATASET: z.string().optional(),

  AI_SERVICE_URL: urlSchema.default('http://localhost:8000'),
  AI_SERVICE_TOKEN: nonEmpty,
});

export type ClientEnv = z.infer<typeof clientEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

export class EnvValidationError extends Error {
  constructor(
    public readonly issues: z.ZodIssue[],
    scope: 'client' | 'server',
  ) {
    const formatted = issues
      .map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('\n');
    super(
      `Invalid ${scope} environment variables:\n${formatted}\n\nCheck .env.example for the full list.`,
    );
    this.name = 'EnvValidationError';
  }
}

function parse<T extends z.ZodTypeAny>(
  schema: T,
  source: Record<string, string | undefined>,
  scope: 'client' | 'server',
): z.infer<T> {
  const result = schema.safeParse(source);
  if (!result.success) {
    throw new EnvValidationError(result.error.issues, scope);
  }
  return result.data;
}

export function parseClientEnv(source: Record<string, string | undefined>): ClientEnv {
  return parse(clientEnvSchema, source, 'client');
}

export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  return parse(serverEnvSchema, source, 'server');
}
