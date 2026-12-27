import { HotelPromotions } from '@/components/hotel/hotel-promotions';
import { BackButton } from '@/components/navigation/back-button';
import { PromoBanners } from '@/components/restaurants/promo-banners';
import { Text } from '@/components/ui/text';
import { isVenue } from '@/components/venue-picker';
import { BrandColors } from '@/constants/theme';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Header photo per venue: hotel room for the hotel, each restaurant's own interior
const HERO_IMAGES = {
  hotel: require('@/assets/images/deluxe/deluxe-double/1.jpg'),
  senator: require('@/assets/images/senator-bc.jpg'),
  balkon: require('@/assets/images/grill-bc.jpg'),
} as const;

/** Photo is this much taller than the header, so it fills it with a slight centred crop. */
const HERO_ZOOM = 1.2;

export default function VenuePromotionsScreen() {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const { t } = useTranslation();
  const { venue: venueParam } = useLocalSearchParams<{ venue: string }>();
  const venue = isVenue(venueParam) ? venueParam : 'senator';
  // Measured header height: the photo gets exact pixel size and offset (percentages are unreliable on iOS)
  const [heroHeight, setHeroHeight] = useState(0);
  const photoHeight = heroHeight * HERO_ZOOM;

  return (
    <View style={styles.root}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        {/* Explicit screen width: ImageBackground's % width left a grey strip on the right on iOS */}
        <View
          style={[styles.hero, { width: screenWidth, paddingTop: insets.top + 140 }]}
          onLayout={(e) => setHeroHeight(e.nativeEvent.layout.height)}
        >
          {heroHeight > 0 && (
            <Image
              source={HERO_IMAGES[venue]}
              style={[
                styles.heroImage,
                // Centred vertically: equal crop above and below
                { width: screenWidth, height: photoHeight, top: (heroHeight - photoHeight) / 2 },
              ]}
              resizeMode="cover"
            />
          )}
          <View style={styles.heroOverlay} />
          <View style={[styles.logoWrap, { top: insets.top + 12 }]}>
            <Image
              source={require('@/assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.heroTitle}>{t('promotions.title_full')}</Text>
          <Text style={styles.heroSub}>{t('promotions.subtitle')}</Text>
        </View>

        <View style={styles.body}>
          {venue === 'hotel' ? (
            <View style={styles.hotelWrap}>
              <HotelPromotions />
            </View>
          ) : (
            <PromoBanners restaurant={venue} />
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      <BackButton tint="dark" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },
  hero: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    overflow: 'hidden',
  },
  heroImage: {
    position: 'absolute',
    left: 0,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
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
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    marginTop: 4,
  },
  body: {
    paddingTop: 10,
  },
  hotelWrap: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
});
