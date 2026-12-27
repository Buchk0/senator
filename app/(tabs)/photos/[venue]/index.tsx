import {
  View,
  Image,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Text } from '@/components/ui/text';
import { Image as ExpoImage } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { router, useLocalSearchParams } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { BrandColors } from '@/constants/theme';
import { BackButton } from '@/components/navigation/back-button';
import { PHOTO_REPORT_ALBUMS } from '@/constants/local-photos';

const RESTAURANT_BY_VENUE = { senator: 'Senator', balkon: 'Balkon' } as const;

/** Albums (folders) of one restaurant's photo reports. */
export default function VenuePhotoAlbumsScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const { venue } = useLocalSearchParams<{ venue: string }>();
  const restaurant = RESTAURANT_BY_VENUE[venue === 'balkon' ? 'balkon' : 'senator'];
  const albums = PHOTO_REPORT_ALBUMS.filter((a) => a.restaurant === restaurant);
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/photos');
  };

  return (
    <View style={styles.root}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={require('@/assets/images/home/background.jpg')}
          style={[styles.hero, { paddingTop: insets.top + 140 }]}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay} />
          <View style={[styles.logoWrap, { top: insets.top + 12 }]}>
            <Image
              source={require('@/assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.heroTitle}>{t(`venues.${venue === 'balkon' ? 'balkon' : 'senator'}` as any)}</Text>
          <Text style={styles.heroSub}>{t('photos.title')}</Text>
        </ImageBackground>

        {/* Each photo report is a folder (cover + title) grouped by restaurant */}
        <View style={styles.albumList}>
          {albums.map((album) => (
            <TouchableOpacity
              key={album.key}
              activeOpacity={0.9}
              style={styles.albumCard}
              onPress={() =>
                router.push({ pathname: '/(tabs)/photos/[venue]/[album]', params: { venue, album: album.key } })
              }
            >
              <ExpoImage source={album.photos[0]} style={StyleSheet.absoluteFillObject} contentFit="cover" transition={200} />
              <View style={styles.albumOverlay} />
              <View style={styles.albumText}>
                <Text style={styles.albumTitle}>{t(`photos.albums.${album.titleKey}`)}</Text>
                <Text style={styles.albumMeta}>{t('photos.photos_count', { count: album.photos.length })}</Text>
              </View>
              <View style={styles.albumChevron}>
                <MaterialIcons name="chevron-right" size={22} color={BrandColors.white} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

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
    paddingBottom: 40,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  logoWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  logo: {
    width: 64,
    height: 36,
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
  albumList: {
    paddingHorizontal: 16,
    paddingTop: 20,
    gap: 14,
  },
  albumCard: {
    height: 150,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#eee',
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 16,
  },
  albumOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  albumText: {
    flex: 1,
  },
  albumTitle: {
    color: BrandColors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  albumMeta: {
    marginTop: 2,
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
  },
  albumChevron: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: BrandColors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyWrap: {
    paddingVertical: 80,
    alignItems: 'center',
  },
  emptyText: {
    color: 'rgba(0,0,0,0.45)',
    fontSize: 15,
  },
});
