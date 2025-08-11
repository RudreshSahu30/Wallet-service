import { registerAs } from '@nestjs/config';

export default registerAs('app', (): Record<string, any> => {
  return {
    env: process.env.NODE_ENV,
    name: process.env.APP_NAME ?? 'Wallet Service',

    versioning: {
      enable: process.env.HTTP_VERSIONING_ENABLE === 'true',
      prefix: 'v',
      version: process.env.HTTP_VERSION ?? '1',
    },

    throttle: {
      ttl: 60,
      limit: 10,
    },

    http: {
      host: process.env.HTTP_HOST ?? 'localhost',
      port: process.env.HTTP_PORT
        ? Number.parseInt(process.env.HTTP_PORT)
        : 3001,
    },

    cors: process.env.APP_CORS_ORIGINS,

    jwt: {
      secret: process.env.JWT_SECRET,
      expireIn: process.env.JWT_EXPIRES_IN,
    },

    globalPrefix: '/',
    debug: process.env.APP_DEBUG === 'true',
    logLevel: process.env.APP_LOG_LEVEL ?? 'info',
    clientUrl: process.env.APP_CLIENT_URL,
  };
});
