import { ComponentProps } from 'react';
import { PixelRatio, Text as RNText, StyleSheet } from 'react-native';

type RNTextProps = ComponentProps<typeof RNText>;

/**
 * How far text follows the phone's system font size. Layouts hold up to this
 * size; beyond it fixed-height buttons and tiles would clip or overlap.
 */
export const MAX_FONT_SCALE = 1.2;

function scaledFont(style: RNTextProps['style'], scale: number) {
  if (scale === 1) return undefined;
  const { fontSize, lineHeight, letterSpacing } = StyleSheet.flatten(style) ?? {};
  // Only what the style sets: a nested Text without a fontSize inherits its parent's
  return {
    ...(fontSize ? { fontSize: fontSize * scale } : null),
    ...(lineHeight ? { lineHeight: lineHeight * scale } : null),
    ...(letterSpacing ? { letterSpacing: letterSpacing * scale } : null),
  };
}

/**
 * Use instead of react-native's Text, so the font scale limit applies everywhere.
 *
 * The scale is applied here rather than through react-native's own
 * maxFontSizeMultiplier: on Android (new architecture, RN 0.81) that prop made
 * text render larger than the space measured for it, clipping words and lines.
 */
export function Text({ style, maxFontSizeMultiplier, allowFontScaling = true, ...props }: RNTextProps) {
  const scale = allowFontScaling
    ? Math.min(PixelRatio.getFontScale(), maxFontSizeMultiplier ?? MAX_FONT_SCALE)
    : 1;

  return <RNText {...props} allowFontScaling={false} style={[style, scaledFont(style, scale)]} />;
}
