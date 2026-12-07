// Expo Go stub for @react-native-firebase/auth.
// The native RNFBAppModule is not available in Expo Go, so importing the real
// package crashes the whole app at startup (expo-router eagerly loads every route).
// This stub keeps the app runnable in Expo Go; phone (SMS) auth itself needs a
// development build. It is wired in only when EXPO_GO_STUB_RNFB is set (see
// metro.config.js), so production / dev builds use the real native module.
const EXPO_GO_MESSAGE =
  'SMS přihlášení není dostupné v Expo Go. Použij development build nebo reálný telefon.';

function auth() {
  return {
    currentUser: null,
    async signInWithPhoneNumber() {
      throw new Error(EXPO_GO_MESSAGE);
    },
    async signOut() {
      /* no-op in Expo Go */
    },
    onAuthStateChanged() {
      return () => {};
    },
  };
}

auth.default = auth;
module.exports = auth;
module.exports.default = auth;
