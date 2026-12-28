import { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import ImageViewing from 'react-native-image-viewing';
import { resolveAssetUri } from '@/utils/resolve-asset-uri';
import { ImageViewerHeader } from '@/components/image-viewer-header';
import { Text } from '@/components/ui/text';
import { Image, ImageSource } from 'expo-image';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useTranslation } from 'react-i18next';
import { BrandColors } from '@/constants/theme';
import { usePromoBanners } from '@/hooks/use-promo-banners';
import { usePromoLink } from '@/hooks/use-promo-link';

interface HotelPromoCardProps {
  image: ImageSource | number;
  badge: string;
  title: string;
  description: string;
  onPress?: () => void;
  /** Chevron points down while the card's details are shown below it. */
  expanded?: boolean;
}

function HotelPromoCard({ image, badge, title, description, onPress, expanded }: HotelPromoCardProps) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={onPress} disabled={!onPress}>
      <View style={styles.imageWrap}>
        <Image
          source={image}
          style={StyleSheet.absoluteFillObject}
          contentFit="cover"
          transition={200}
          cachePolicy="memory-disk"
        />
        {badge ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ) : (
          <View />
        )}
      </View>

      <Text style={styles.title}>{title}</Text>

      <View style={styles.footer}>
        <Text style={styles.description}>{description}</Text>
        {onPress && (
          <TouchableOpacity style={styles.chevron} activeOpacity={0.7} onPress={onPress}>
            <MaterialIcons name={expanded ? 'expand-more' : 'chevron-right'} size={22} color={BrandColors.black} />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

const ROMANCE_PHOTOS = [
  require('@/assets/images/hotel/romance/1.jpg'),
  require('@/assets/images/hotel/romance/2.jpg'),
  require('@/assets/images/hotel/romance/3.jpg'),
  require('@/assets/images/hotel/romance/4.jpg'),
  require('@/assets/images/hotel/romance/5.jpg'),
  require('@/assets/images/hotel/romance/6.jpg'),
  require('@/assets/images/hotel/romance/7.jpg'),
  require('@/assets/images/hotel/romance/8.jpg'),
  require('@/assets/images/hotel/romance/9.jpg'),
  require('@/assets/images/hotel/romance/10.jpg'),
  require('@/assets/images/hotel/romance/11.jpg'),
  require('@/assets/images/hotel/romance/12.jpg'),
  require('@/assets/images/hotel/romance/13.jpg'),
];
const ROMANCE_PHOTOS_FOR_VIEWER = ROMANCE_PHOTOS.map((src) => ({ uri: resolveAssetUri(src) }));
const PHOTO_GAP = 8;

/** 3-column grid of romance photos; tap opens the fullscreen viewer. */
function RomancePhotos() {
  const [width, setWidth] = useState(0);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);
  // Explicit size: aspectRatio inside a wrapping row is ignored on iOS
  const size = width ? Math.floor((width - PHOTO_GAP * 2) / 3) : 0;

  return (
    <>
      <View style={styles.photosWrap} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
        {size > 0 &&
          ROMANCE_PHOTOS.map((src, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.photoTouch, { width: size, height: size }]}
              activeOpacity={0.9}
              onPress={() => {
                setViewerIndex(i);
                setViewerVisible(true);
              }}
            >
              <Image source={src} style={{ width: size, height: size }} contentFit="cover" cachePolicy="memory-disk" />
            </TouchableOpacity>
          ))}
      </View>
      {/* Viewer outside the grid: as a flex child it took a gap slot and pushed the 3rd photo to a new row */}
      <ImageViewing
        images={ROMANCE_PHOTOS_FOR_VIEWER}
        imageIndex={viewerIndex}
        visible={viewerVisible}
        onRequestClose={() => setViewerVisible(false)}
        HeaderComponent={() => <ImageViewerHeader onClose={() => setViewerVisible(false)} />}
      />
    </>
  );
}

/** Details of the built-in "Romance above the city" rate, per the designer's Figma. */
function RomanceDetails() {
  const { t } = useTranslation();
  const items = t('hotel.promo_romance.items', {
    returnObjects: true,
  }) as string[];

  return (
    <View style={styles.details}>
      <Text style={styles.detailsTitle}>{t('hotel.promo_romance.includes_title')}</Text>
      {items.map((item) => (
        <View key={item} style={styles.detailsRow}>
          <Text style={styles.detailsText}>{item}</Text>
        </View>
      ))}
      <View style={styles.conditions}>
        <View style={styles.conditionBox}>
          <Text style={styles.conditionText}>{t('hotel.promo_romance.early')}</Text>
        </View>
        <View style={styles.conditionBox}>
          <Text style={styles.conditionText}>{t('hotel.promo_romance.cancel')}</Text>
        </View>
      </View>
      <RomancePhotos />
    </View>
  );
}

export function HotelPromotions() {
  const { t } = useTranslation();
  const [romanceOpen, setRomanceOpen] = useState(false);
  const { banners, loading } = usePromoBanners('hotel');
  const linkHandler = usePromoLink();

  // Avoid flashing the built-in card while the admin's ones are loading
  if (loading) return null;

  // Built-in card only until hotel banners exist in the admin panel
  if (!banners) {
    return (
      <View>
        <HotelPromoCard
          image={require('@/assets/images/hotel/promo-romance.png')}
          badge={t('hotel.promo_romance.badge')}
          title={t('hotel.promo_romance.title')}
          description={t('hotel.promo_romance.description')}
          onPress={() => setRomanceOpen((open) => !open)}
          expanded={romanceOpen}
        />
        {romanceOpen && <RomanceDetails />}
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {banners.map((b) => (
        <HotelPromoCard
          key={b.id}
          image={{ uri: b.imageUrl }}
          badge={b.badge}
          title={b.title}
          description={b.description}
          onPress={linkHandler(b.link, b.title)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 20,
  },
  card: {
    backgroundColor: BrandColors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    padding: 12,
    paddingBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  imageWrap: {
    height: 136,
    borderRadius: 14,
    overflow: 'hidden',
    justifyContent: 'space-between',
    padding: 10,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#f3e4cf',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '500',
    color: BrandColors.black,
  },
  title: {
    marginTop: 16,
    paddingHorizontal: 6,
    fontSize: 22,
    lineHeight: 26,
    fontWeight: '600',
    color: BrandColors.gold,
    textTransform: 'uppercase',
  },
  footer: {
    marginTop: 10,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  description: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
    color: 'rgba(0,0,0,0.75)',
  },
  details: {
    marginTop: 20,
    paddingHorizontal: 4,
  },
  detailsTitle: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '600',
    color: BrandColors.gold,
    marginBottom: 6,
  },
  detailsRow: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(198, 156, 109, 0.6)',
  },
  detailsText: {
    fontSize: 13,
    lineHeight: 18,
    color: BrandColors.black,
  },
  conditions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  conditionBox: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(198, 156, 109, 0.6)',
    paddingHorizontal: 10,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  conditionText: {
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    color: BrandColors.black,
  },
  photosWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: PHOTO_GAP,
    marginTop: 20,
  },
  photoTouch: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  chevron: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: BrandColors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
