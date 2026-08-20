import { envSchema } from "./env.schema"

const loadConfig = () => {
  const env = envSchema.parse(process.env)

  return Object.freeze({
    server: {
      port: env.PORT,
      nodeEnv: env.NODE_ENV
    },
    database: {
      url: env.DATABASE_URL
    },
    client: {
      url: env.FRONT_END_URL
    },
    redis: {
      url: env.REDIS_URL
    },
    api: {
      anthropic: env.ANTHROPIC_API_KEY,
      voyage: env.VOYAGE_API_KEY
    }
  })
}

export const config = loadConfig()
export type Config = typeof config
