import { ENV } from "@/configs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

export const saveData = async (key: string, value: any) => {
  const json = JSON.stringify(value);
  if (ENV.useSecure) await SecureStore.setItemAsync(key, json);
  else await AsyncStorage.setItem(key, json);
};

export const getData = async (key: string) => {
  const json = ENV.useSecure
    ? await SecureStore.getItemAsync(key)
    : await AsyncStorage.getItem(key);
  return json ? JSON.parse(json) : null;
};
