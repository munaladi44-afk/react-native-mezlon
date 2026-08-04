/**
 * Typed Lingua design tokens for styles that cannot use NativeWind classes
 * (for example navigation options, SVGs, and animation values).
 */
export const colors = {
  brand: {
    purple: "#6C4EF5",
    deepPurple: "#5B3BF6",
    blue: "#4D8BFF",
    green: "#21C16B",
  },
  semantic: {
    success: "#21C16B",
    warning: "#FFC800",
    streak: "#FF8A00",
    error: "#FF4D4F",
    info: "#4D8BFF",
  },
  neutral: {
    textPrimary: "#0D132B",
    textSecondary: "#6B7280",
    border: "#E5E7EB",
    surface: "#F6F7FB",
    background: "#FFFFFF",
  },
} as const;

export const fontFamilies = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semibold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
} as const;

export const typography = {
  h1: { fontFamily: fontFamilies.bold, fontSize: 32, lineHeight: 38.4 },
  h2: { fontFamily: fontFamilies.semibold, fontSize: 24, lineHeight: 31.2 },
  h3: { fontFamily: fontFamilies.semibold, fontSize: 20, lineHeight: 26 },
  h4: { fontFamily: fontFamilies.medium, fontSize: 16, lineHeight: 22.4 },
  bodyLarge: { fontFamily: fontFamilies.regular, fontSize: 16, lineHeight: 25.6 },
  bodyMedium: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 22.4 },
  bodySmall: { fontFamily: fontFamilies.regular, fontSize: 13, lineHeight: 20.8 },
  caption: { fontFamily: fontFamilies.regular, fontSize: 11, lineHeight: 15.4 },
} as const;

export const radii = {
  control: 12,
  card: 16,
  pill: 9999,
} as const;

export const shadows = {
  card: {
    shadowColor: colors.neutral.textPrimary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 3,
  },
} as const;
