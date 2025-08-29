import dotenv from 'dotenv'
dotenv.config()

const BASE_CONFIG = {
  client: 'pg',
  migrations: { directory: './migrations' },
  seeds: { directory: './seeds' }
}

const config = {
  development: {
    ...BASE_CONFIG,
    connection: {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    },
    pool: { min: 2, max: 10 }
  },

  staging: {
    ...BASE_CONFIG,
    connection: {
      host: process.env.STAGING_DB_HOST,
      port: process.env.STAGING_DB_PORT,
      user: process.env.STAGING_DB_USER,
      password: process.env.STAGING_DB_PASSWORD,
      database: process.env.STAGING_DB_NAME,
      ssl: process.env.STAGING_DB_SSL === "true"
    },
    pool: { min: 2, max: 10 }
  },

  production: {
    ...BASE_CONFIG,
    connection: {
      host: process.env.PROD_DB_HOST,
      port: process.env.PROD_DB_PORT,
      user: process.env.PROD_DB_USER,
      password: process.env.PROD_DB_PASSWORD,
      database: process.env.PROD_DB_NAME,
      ssl: process.env.PROD_DB_SSL === "true"
    },
    pool: { min: 2, max: 10 }
  }
}

export default config
