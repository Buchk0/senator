import { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import ImageViewing from 'react-native-image-viewing';
import { ImageViewerHeader } from '@/components/image-viewer-header';
import { BrandColors } from '@/constants/theme';
import { resolveAssetUri } from '@/utils/resolve-asset-uri';

// Holiday opening-hours posters (Senator, Balkon). Both are 1600×1217.
const POSTERS = [
  require('@/assets/images/home/new-year-senator.jpg'),
  require('@/assets/images/home/new-year-balkon.jpg'),
];
const POSTERS_FOR_VIEWER = POSTERS.map((src) => ({ uri: resolveAssetUri(src) }));
const POSTER_ASPECT = 1217 / 1600;
const GAP = 12;

/** Two small poster thumbnails side by side; tap opens the full poster. */
export function HomePosters() {
  const [width, setWidth] = useState(0);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);
  // Explicit size from the measured row: aspectRatio in a row is unreliable on iOS
  const thumbWidth = width ? Math.floor((width - GAP) / 2) : 0;
  const thumbHeight = Math.round(thumbWidth * POSTER_ASPECT);

  return (
    <>
      <View style={styles.row} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
        {thumbWidth > 0 &&
          POSTERS.map((src, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.thumb, { width: thumbWidth, height: thumbHeight }]}
              activeOpacity={0.85}
              onPress={() => {
                setViewerIndex(i);
                setViewerVisible(true);
              }}
            >
              <Image
                source={src}
                style={{ width: thumbWidth, height: thumbHeight }}
                contentFit="cover"
                cachePolicy="memory-disk"
              />
            </TouchableOpacity>
          ))}
      </View>
      <ImageViewing
        images={POSTERS_FOR_VIEWER}
        imageIndex={viewerIndex}
        visible={viewerVisible}
        onRequestClose={() => setViewerVisible(false)}
        HeaderComponent={() => <ImageViewerHeader onClose={() => setViewerVisible(false)} />}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: GAP,
  },
  thumb: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BrandColors.gold,
    overflow: 'hidden',
  },
});
