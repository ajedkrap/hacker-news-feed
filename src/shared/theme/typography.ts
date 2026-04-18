import { Platform } from 'react-native';

// iOS uses PostScript names ("Merriweather24pt-Bold"), Android uses filename
// ("Merriweather-Bold"). Platform.select keeps one source of truth per weight.
const ff = (ios: string, android: string) =>
  Platform.select({ ios, android, default: android }) as string;

export const fonts = {
  bold: ff('Merriweather24pt-Bold', 'Merriweather-Bold'),
  semiBold: ff('Merriweather24pt-SemiBold', 'Merriweather-SemiBold'),
  regular: ff('Merriweather24pt-Regular', 'Merriweather-Regular'),
} as const;

export const typography = {
  heading: {
    fontFamily: fonts.bold,
    fontSize: 22,
    lineHeight: 30,
  },
  subheading: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  caption: {
    fontFamily: fonts.regular,
    fontSize: 13,
  },
  button: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
  },
} as const;
