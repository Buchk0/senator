import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { VenuePicker } from '@/components/venue-picker';

/** Photo reports: pick a restaurant first, then one of its albums. */
export default function PhotosScreen() {
  const { t } = useTranslation();

  return (
    <VenuePicker
      title={t('photos.title')}
      subtitle=""
      venues={['senator', 'balkon']}
      onSelect={(venue) => router.push({ pathname: '/(tabs)/photos/[venue]', params: { venue } })}
    />
  );
}
