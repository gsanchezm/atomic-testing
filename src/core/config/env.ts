import 'dotenv/config';

export const env = {
  platform: process.env.PLATFORM as 'web' | 'android' | 'ios' | 'api',
  viewport: process.env.VIEWPORT as 'desktop' | 'responsive' | undefined,
  driver: process.env.DRIVER as 'playwright' | 'appium' | 'api',
  baseUrl: process.env.BASE_URL as string,
  apiBaseUrl: process.env.API_BASE_URL as string,
  countryCode: (process.env.COUNTRY_CODE ?? 'US') as string,
  language: (process.env.LANGUAGE ?? 'en') as string
};