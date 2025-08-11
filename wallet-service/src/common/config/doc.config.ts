import { registerAs } from '@nestjs/config';

export default registerAs('doc', () => ({
  name: 'Wallet Service APIs Specification',
  description: 'Section for description',
  version: '1.0',
  prefix: '/docs',
  outputPath: './',
  jsonFilename: 'service-wallet.json',
  generateJson: true,
}));
