const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

module.exports = withNativewind(config, {
  // Keep CSS variables intact for react-native-css and NativeWind v5.
  inlineVariables: false,
  // Class-name support is provided by the explicit primitives in /tw.
  globalClassNamePolyfill: false,
});
