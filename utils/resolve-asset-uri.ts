import { Image } from 'react-native';

/**
 * Returns a usable image URI from a `require(...)` asset or a remote source,
 * on both native and web. On web, `Image.resolveAssetSource` may be unavailable
 * and bundled assets already resolve to an object/string, so handle those first.
 */
export function resolveAssetUri(src: any): string | undefined {
  if (src == null) return undefined;
  if (typeof src === 'string') return src;
  if (typeof src === 'object' && typeof src.uri === 'string') return src.uri;
  if (typeof Image.resolveAssetSource === 'function') {
    const resolved = Image.resolveAssetSource(src);
    return resolved ? resolved.uri : undefined;
  }
  return undefined;
}
