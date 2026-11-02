import { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image as RNImage } from 'react-native';
import { Text } from '@/components/ui/text';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import ImageViewing from 'react-native-image-viewing';
import { ImageViewerHeader } from '@/components/image-viewer-header';
import { BrandColors } from '@/constants/theme';

const GUEST_PHOTOS = [
  require('@/assets/images/hotel/guests/1.png'),
  require('@/assets/images/hotel/guests/2.png'),
  require('@/assets/images/hotel/guests/3.png'),
  require('@/assets/images/hotel/guests/4.png'),
  require('@/assets/images/hotel/guests/5.png'),
  require('@/assets/images/hotel/guests/6.png'),
];

const GUEST_PHOTOS_FOR_VIEWER = GUEST_PHOTOS.map((src) => ({
  uri: RNImage.resolveAssetSource(src).uri,
}));

const COLUMNS = 3;
const GAP = 8;

export function HotelGuests() {
  const { t } = useTranslation();
  const [viewerIndex, setViewerIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);

  const rows: number[][] = [];
  for (let i = 0; i < GUEST_PHOTOS.length; i += COLUMNS) {
    rows.push(GUEST_PHOTOS.slice(i, i + COLUMNS));
  }

  return (
    <View>
      <Text style={styles.title}>{t('hotel.famous_guests_title')}</Text>
      <View style={styles.grid}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((photo, index) => (
              <TouchableOpacity
                key={index}
                style={styles.photoTouch}
                activeOpacity={0.85}
                onPress={() => {
                  setViewerIndex(rowIndex * COLUMNS + index);
                  setViewerVisible(true);
                }}
              >
                <Image source={photo} style={styles.photo} contentFit="cover" />
              </TouchableOpacity>
            ))}
            {/* keep the last row aligned to the grid when it is not full */}
            {Array.from({ length: COLUMNS - row.length }).map((_, index) => (
              <View key={`spacer-${index}`} style={styles.spacer} />
            ))}
          </View>
        ))}
      </View>

      <ImageViewing
        images={GUEST_PHOTOS_FOR_VIEWER}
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
  grid: {
    gap: GAP,
    marginHorizontal: -8,
  },
  row: {
    flexDirection: 'row',
    gap: GAP,
  },
  photoTouch: {
    flex: 1,
  },
  photo: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 18,
  },
  spacer: {
    flex: 1,
  },
});
