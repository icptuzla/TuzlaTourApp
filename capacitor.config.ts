import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tuzlatourguide',
  appName: 'android',
  webDir: 'dist',
  plugins: {LocalNotifications: {
      presentationOptions: ['banner', 'list'],
    }
  }
};

export default config;
