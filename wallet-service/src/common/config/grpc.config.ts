import { registerAs } from '@nestjs/config';

export default registerAs(
  'grpc',
  (): Record<string, any> => ({
    // Auth service configuration
    url: process.env.GRPC_URL,
    servicePackage: process.env.GRPC_SERVICE_PACKAGE,

    // User service configuration
    user: {
      url: process.env.GRPC_USER_URL,
      servicePackage: process.env.GRPC_USER_SERVICE_PACKAGE,
    },
  }),
);
