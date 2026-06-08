import AsyncStorage from '@react-native-async-storage/async-storage';

const SERVER_URL_KEY = 'pulsegrid_server_url';

export const storageService = {
  async saveServerUrl(url: string): Promise<void> {
    await AsyncStorage.setItem(SERVER_URL_KEY, url);
  },

  async loadServerUrl(): Promise<string | null> {
    return AsyncStorage.getItem(SERVER_URL_KEY);
  },
};
