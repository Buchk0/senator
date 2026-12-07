import { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import ImageViewing from 'react-native-image-viewing';
import { ImageViewerHeader } from '@/components/image-viewer-header';
import { BrandColors } from '@/constants/theme';
import { FAMOUS_GUEST_PHOTOS } from '@/constants/local-photos';
import { resolveAssetUri } from '@/utils/resolve-asset-uri';

const GUEST_PHOTOS = FAMOUS_GUEST_PHOTOS;

const GUEST_PHOTOS_FOR_VIEWER = GUEST_PHOTOS.map((src) => ({
  uri: resolveAssetUri(src) ?? '',
}));

/** Rows shown before the "show all" button is pressed. */
const COLLAPSED_COUNT = 9;

const COLUMNS = 3;
const GAP = 8;

export function HotelGuests() {
  const { t } = useTranslation();
  const [viewerIndex, setViewerIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const visiblePhotos = expanded ? GUEST_PHOTOS : GUEST_PHOTOS.slice(0, COLLAPSED_COUNT);

  const rows: number[][] = [];
  for (let i = 0; i < visiblePhotos.length; i += COLUMNS) {
    rows.push(visiblePhotos.slice(i, i + COLUMNS));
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
                <Image source={photo} style={styles.photo} contentFit="cover" contentPosition="top" />
              </TouchableOpacity>
            ))}
            {/* keep the last row aligned to the grid when it is not full */}
            {Array.from({ length: COLUMNS - row.length }).map((_, index) => (
              <View key={`spacer-${index}`} style={styles.spacer} />
            ))}
          </View>
        ))}
      </View>

      {GUEST_PHOTOS.length > COLLAPSED_COUNT && (
        <TouchableOpacity
          style={styles.moreBtn}
          activeOpacity={0.8}
          onPress={() => setExpanded((v) => !v)}
        >
          <Text style={styles.moreText}>
            {expanded
              ? t('hotel.famous_guests_show_less')
              : t('hotel.famous_guests_show_all', { count: GUEST_PHOTOS.length })}
          </Text>
        </TouchableOpacity>
      )}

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
  moreBtn: {
    marginTop: 16,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BrandColors.gold,
  },
  moreText: {
    color: BrandColors.gold,
    fontSize: 14,
    fontWeight: '600',
  },
});
