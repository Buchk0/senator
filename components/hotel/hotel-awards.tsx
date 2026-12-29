import { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import ImageViewing from 'react-native-image-viewing';
import { ImageViewerHeader } from '@/components/image-viewer-header';
import { BrandColors } from '@/constants/theme';
import { resolveAssetUri } from '@/utils/resolve-asset-uri';

// Booking.com and Kazakh Tourism alternate: Booking 2027, KT Senator Hotel 2026,
// Booking 2026, KT Senator, Booking 2025, KT Senator restaurant, Booking 2024, KT Balkon;
// then Лидер отрасли 2020, Лучшее предприятие 2020, Народное признание 2019, 2018,
// Звезда качества 2018, ekaraganda 2017, 2GIS 2017
const AWARDS = [
  require('@/assets/images/hotel/awards/1.jpg'),
  require('@/assets/images/hotel/awards/2.jpg'),
  require('@/assets/images/hotel/awards/3.jpg'),
  require('@/assets/images/hotel/awards/4.jpg'),
  require('@/assets/images/hotel/awards/5.jpg'),
  require('@/assets/images/hotel/awards/6.jpg'),
  require('@/assets/images/hotel/awards/7.jpg'),
  require('@/assets/images/hotel/awards/8.jpg'),
  require('@/assets/images/hotel/awards/9.jpg'),
  require('@/assets/images/hotel/awards/10.jpg'),
  require('@/assets/images/hotel/awards/11.jpg'),
  require('@/assets/images/hotel/awards/12.jpg'),
  require('@/assets/images/hotel/awards/13.jpg'),
  require('@/assets/images/hotel/awards/14.jpg'),
  require('@/assets/images/hotel/awards/15.jpg'),
];
const AWARDS_FOR_VIEWER = AWARDS.map((src) => ({ uri: resolveAssetUri(src) ?? '' }));
// Thumbnail box is A4 portrait; the two landscape plaques are shown whole (contain)
const AWARD_ASPECT = 1600 / 1131;
const GAP = 8;

/** Hotel award certificates in a 3-column grid; tap opens the full certificate. */
export function HotelAwards() {
  const { t } = useTranslation();
  const [width, setWidth] = useState(0);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);
  // Explicit size from the measured row: aspectRatio in a row is unreliable on iOS
  const thumbWidth = width ? Math.floor((width - GAP * 2) / 3) : 0;
  const thumbHeight = Math.round(thumbWidth * AWARD_ASPECT);

  return (
    <View>
      <Text style={styles.title}>{t('hotel.awards_title')}</Text>
      <View style={styles.row} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
        {thumbWidth > 0 &&
          AWARDS.map((src, i) => (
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
                contentFit="contain"
                cachePolicy="memory-disk"
              />
            </TouchableOpacity>
          ))}
      </View>
      <ImageViewing
        images={AWARDS_FOR_VIEWER}
        imageIndex={viewerIndex}
        visible={viewerVisible}
        onRequestClose={() => setViewerVisible(false)}
        HeaderComponent={() => <ImageViewerHeader onClose={() => setViewerVisible(false)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: BrandColors.gold,
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
  },
  thumb: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(198, 156, 109, 0.5)',
    backgroundColor: '#f5f1ea',
    overflow: 'hidden',
  },
});
