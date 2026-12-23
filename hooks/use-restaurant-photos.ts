import { useEffect, useMemo, useState } from 'react';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';
import { db } from '@/constants/firebase';
import { contentCache } from '@/utils/content-cache';
import { resolveAssetUri } from '@/utils/resolve-asset-uri';
import { LOCAL_RESTAURANT_PHOTOS } from '@/constants/local-photos';

export type PhotoRestaurant = 'Senator' | 'Balkon';

/**
 * Old low-res Senator and Balkon photos (Firestore, uploaded 2026-07-05) the
 * client asked to remove. Hidden here until they are deactivated in the admin panel.
 */
const HIDDEN_PHOTO_IDS = new Set([
  '7VTIvXXuTvYFg18xqUcA',
  '9ov9AavKJLrZIKHQuimS',
  'qKX0TqYHdBereDRiKLsv',
  'QzbLarniI5nboMsx8X5U',
  'U1JdTiP8ei7aq3GH6jlv',
  'e7lMfbWfKfLV2PXLZkyU',
  // Balkon
  'AOdSlk6JsqnUlm6tK6Cs',
  'k6Mfaa2XvcHMGYrg482M',
  'Q4LjWxXKyYOmRnMPX5fV',
  'jeaPEJqQixrIo2L5aJF4',
  'SX3TDwzkNoY6BlgFS72A',
]);

export interface RestaurantPhoto {
  id: string;
  restaurant: PhotoRestaurant;
  imageUrl: string;
  active: boolean;
  createdAt?: { seconds: number; nanoseconds: number };
}

function toPhoto(id: string, data: Record<string, any>): RestaurantPhoto {
  return {
    id,
    restaurant: data.restaurant,
    imageUrl: data.imageUrl,
    active: data.active,
    createdAt: data.createdAt,
  };
}

function sortByCreatedAtDesc(a: RestaurantPhoto, b: RestaurantPhoto): number {
  return (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0);
}

export function useRestaurantPhotos(restaurant: PhotoRestaurant) {
  const cached = contentCache.restaurantPhotos;
  const initialPhotos = cached
    ? cached
        .filter((d) => d.data.restaurant === restaurant)
        .map((d) => toPhoto(d.id, d.data))
        .sort(sortByCreatedAtDesc)
    : [];

  const [photos, setPhotos] = useState<RestaurantPhoto[]>(initialPhotos);
  const [loading, setLoading] = useState(!cached);

  useEffect(() => {
    // Already fetched in the background at app startup — filter from that
    // cache instead of re-querying Firestore on every mount.
    if (contentCache.restaurantPhotos) {
      const items = contentCache.restaurantPhotos
        .filter((d) => d.data.restaurant === restaurant)
        .map((d) => toPhoto(d.id, d.data))
        .sort(sortByCreatedAtDesc);
      setPhotos(items);
      setLoading(false);
      return;
    }

    let cancelled = false;

    setLoading(true);
    getDocs(
      query(
        collection(db, 'restaurantPhotos'),
        where('restaurant', '==', restaurant),
        where('active', '==', true),
        orderBy('createdAt', 'desc')
      )
    )
      .then((snap) => {
        if (cancelled) return;
        setPhotos(snap.docs.map((d) => toPhoto(d.id, d.data())));
      })
      .catch(console.error)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [restaurant]);

  return { photos, loading };
}

export interface GalleryItem {
  key: string;
  /** Pass straight to expo-image `source`. */
  source: { uri: string } | number;
  /** URI for react-native-image-viewing. */
  uri: string;
}

/**
 * Photos bundled with the app (new 1600px shoot) first, then remote (Firestore)
 * restaurant photos, which are mostly older 682x410 uploads and look soft.
 */
export function useRestaurantGallery(restaurant: PhotoRestaurant) {
  const { photos, loading } = useRestaurantPhotos(restaurant);
  const items = useMemo<GalleryItem[]>(
    () => [
      ...LOCAL_RESTAURANT_PHOTOS[restaurant].map((src, i) => ({
        key: `local-${i}`,
        source: src,
        uri: resolveAssetUri(src) ?? '',
      })),
      ...photos
        .filter((p) => !HIDDEN_PHOTO_IDS.has(p.id))
        .map((p) => ({ key: p.id, source: { uri: p.imageUrl }, uri: p.imageUrl })),
    ],
    [photos, restaurant],
  );
  return { items, loading };
}
