import type { FontSource } from "expo-font";

/** One canonical map for Expo Font and the CSS font-family token names. */
export const appFontSources: Record<string, FontSource> = {
  "Poppins-Regular": require("../assets/assets/fonts/Poppins-Regular.ttf"),
  "Poppins-Medium": require("../assets/assets/fonts/Poppins-Medium.ttf"),
  "Poppins-SemiBold": require("../assets/assets/fonts/Poppins-SemiBold.ttf"),
  "Poppins-Bold": require("../assets/assets/fonts/Poppins-Bold.ttf"),
};
