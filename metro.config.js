const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// react-native-image-viewing ships only .ios/.android native variants and relies
// on RN-native APIs (resolveAssetSource, VirtualizedList internals) that break on
// web. On the web platform, redirect it to a lightweight local shim.
const imageViewingWebShim = path.resolve(__dirname, 'shims/image-viewing.web.tsx');
// react-async-hook's package.json `module` field points to a non-existent path
// (missing the dist/ prefix), which breaks Metro web resolution. Redirect to main.
const reactAsyncHookMain = path.resolve(__dirname, 'node_modules/react-async-hook/dist/index.js');
// Expo Go lacks the native @react-native-firebase module, which crashes the app
// at startup. When running in Expo Go (EXPO_GO_STUB_RNFB=1) swap it for a stub.
// Production/dev builds don't set the flag, so they use the real native module.
const rnfbAuthStub = path.resolve(__dirname, 'shims/rnfb-auth.stub.js');
const originalResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'web' && moduleName === 'react-native-image-viewing') {
    return { type: 'sourceFile', filePath: imageViewingWebShim };
  }
  if (process.env.EXPO_GO_STUB_RNFB && moduleName === '@react-native-firebase/auth') {
    return { type: 'sourceFile', filePath: rnfbAuthStub };
  }
  if (moduleName === 'react-async-hook') {
    return { type: 'sourceFile', filePath: reactAsyncHookMain };
  }
  if (originalResolveRequest) {
    return originalResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
