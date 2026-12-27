import { useState } from 'react';
import {
  View,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Text } from '@/components/ui/text';
import { Image as ExpoImage } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { router, useLocalSearchParams } from 'expo-router';
import ImageViewing from 'react-native-image-viewing';
import { ImageViewerHeader } from '@/components/image-viewer-header';
import { BrandColors } from '@/constants/theme';
import { BackButton } from '@/components/navigation/back-button';
import { PHOTO_REPORT_ALBUMS } from '@/constants/local-photos';
import { resolveAssetUri } from '@/utils/resolve-asset-uri';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const H_PADDING = 12;
const GAP = 8;
const COLS = 3;
const PHOTO_SIZE = (SCREEN_WIDTH - H_PADDING * 2 - GAP * (COLS - 1)) / COLS;

/** One photo report album (folder) opened from the Photo reports screen. */
export default function PhotoAlbumScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const { venue, album: albumKey } = useLocalSearchParams<{ venue: string; album: string }>();
  const album = PHOTO_REPORT_ALBUMS.find((a) => a.key === albumKey);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace({ pathname: '/(tabs)/photos/[venue]', params: { venue: venue ?? 'senator' } });
  };

  if (!album) {
    return (
      <View style={[styles.root, styles.emptyWrap]}>
        <Text style={styles.emptyText}>{t('photos.empty')}</Text>
        <BackButton tint="light" onPress={goBack} />
      </View>
    );
  }

  const photosForViewer = album.photos.map((src) => ({ uri: resolveAssetUri(src) ?? '' }));

  return (
    <View style={styles.root}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={album.photos[0]}
          style={[styles.hero, { paddingTop: insets.top + 140 }]}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay} />
          <Text style={styles.heroTitle}>{t(`photos.albums.${album.titleKey}`)}</Text>
          <Text style={styles.heroSub}>
            {album.restaurant} · {t('photos.photos_count', { count: album.photos.length })}
          </Text>
        </ImageBackground>

        <View style={styles.grid}>
          {album.photos.map((src, i) => (
            <TouchableOpacity
              key={i}
              activeOpacity={0.85}
              onPress={() => {
                setViewerIndex(i);
                setViewerVisible(true);
              }}
              style={styles.photoTouch}
            >
              <ExpoImage source={src} style={styles.photo} contentFit="cover" transition={200} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      <ImageViewing
        images={photosForViewer}
        imageIndex={viewerIndex}
        visible={viewerVisible}
        onRequestClose={() => setViewerVisible(false)}
        HeaderComponent={() => <ImageViewerHeader onClose={() => setViewerVisible(false)} />}
      />

      <BackButton tint="dark" onPress={goBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },
  hero: {
    width: '100%',
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroTitle: {
    color: BrandColors.white,
    fontSize: 28,
    fontWeight: '700',
  },
  heroSub: {
    marginTop: 4,
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: H_PADDING,
    paddingTop: 16,
    gap: GAP,
  },
  photoTouch: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: 20,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
    backgroundColor: '#eee',
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: 'rgba(0,0,0,0.45)',
    fontSize: 15,
  },
});
