import { useState } from 'react';
import {
  View,
  Image,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Linking,
} from 'react-native';
import { Text } from '@/components/ui/text';
import ImageViewing from 'react-native-image-viewing';
import { ImageViewerHeader } from '@/components/image-viewer-header';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BrandColors } from '@/constants/theme';
import { useTranslation } from 'react-i18next';
import { BackButton } from '@/components/navigation/back-button';
import { CONFERENCE_CONTACT, useContactActions } from '@/hooks/use-contact-actions';
import { ConferencePrices } from '@/components/conference/conference-prices';
import { ConferenceMenu } from '@/components/conference/conference-menu';
import { resolveAssetUri } from '@/utils/resolve-asset-uri';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const NAV_DARK = '#1a2035';

const PHOTO_GAP = 8;
const PHOTO_H_PAD = 16;
// Photos in a 3-column grid that wraps onto new rows.
const PHOTO_WIDTH = (SCREEN_WIDTH - PHOTO_H_PAD * 2 - PHOTO_GAP * 2) / 3;

const PHOTOS = [
  require('@/assets/images/conference/conference-photo-1.jpg'),
  require('@/assets/images/conference/conference-photo-2.jpg'),
  require('@/assets/images/conference/conference-photo-3.jpg'),
  require('@/assets/images/conference/conference-photo-4.jpg'),
];

const PHOTOS_FOR_VIEWER = PHOTOS.map((src) => ({
  uri: resolveAssetUri(src),
}));

type TabKey = 'info' | 'photos' | 'coffee' | 'lunch';

export default function ConferenceScreen() {
  const insets = useSafeAreaInsets();
  const { t, i18n } = useTranslation();
  // Tab buttons always stay in English, like the navbar
  const tEn = i18n.getFixedT('en');
  const [activeTab, setActiveTab] = useState<TabKey>('info');
  const [viewerIndex, setViewerIndex] = useState(0);
  const [viewerVisible, setViewerVisible] = useState(false);
  const { showContactAlert } = useContactActions();

  const TABS: { key: TabKey; label: string }[] = [
    { key: 'info',   label: tEn('conference.tab_info') },
    { key: 'photos', label: tEn('conference.tab_photos') },
    { key: 'coffee', label: tEn('conference.tab_coffee') },
    { key: 'lunch',  label: tEn('conference.tab_lunch') },
  ];

  return (
    <View style={styles.root}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>

        {/* ─── Hero ─── */}
        <ImageBackground
          source={require('@/assets/images/conference/conference-bc.jpg')}
          style={styles.hero}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay} />

          <View style={[styles.logoWrap, { top: insets.top + 16 }]}>
            <Image
              source={require('@/assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>{t('conference.title')}</Text>
            <Text style={styles.heroSub}>{t('conference.subtitle')}</Text>
          </View>
        </ImageBackground>

        {/* ─── Tab pills ─── */}
        <View style={styles.tabsRow}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[styles.tabBtn, activeTab === tab.key && styles.tabBtnActive]}
              activeOpacity={0.8}
            >
              <Text
                maxFontSizeMultiplier={1.1}
                style={[
                  styles.tabLabel,
                  tab.label.includes('\n') && styles.tabLabelTwoLines,
                  activeTab === tab.key && styles.tabLabelActive,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ─── Photos ─── */}
        {activeTab === 'photos' && (
          <View style={styles.photosWrap}>
            {PHOTOS.map((src, i) => (
              <TouchableOpacity
                key={i}
                style={styles.photoTouch}
                activeOpacity={0.9}
                onPress={() => { setViewerIndex(i); setViewerVisible(true); }}
              >
                <Image source={src} style={styles.photo} resizeMode="cover" />
              </TouchableOpacity>
            ))}
          </View>
        )}

        <ImageViewing
          images={PHOTOS_FOR_VIEWER}
          imageIndex={viewerIndex}
          visible={viewerVisible}
          onRequestClose={() => setViewerVisible(false)}
          HeaderComponent={() => <ImageViewerHeader onClose={() => setViewerVisible(false)} />}
        />

        {activeTab === 'coffee' && <ConferenceMenu type="coffee_break" />}
        {activeTab === 'lunch' && <ConferenceMenu type="business_lunch" />}

        {/* ─── Info ─── */}
        {activeTab === 'info' && (
          <View style={styles.infoWrap}>
            <ConferencePrices />

            <View style={[styles.infoCard, { marginTop: 16 }]}>
              <Text style={styles.infoCardTitle}>{t('conference.hours_title')}</Text>
              <View style={styles.infoDivider} />
              <View style={styles.scheduleRow}>
                <Text style={styles.scheduleDay}>{t('conference.hours_daily')}</Text>
                <Text style={styles.scheduleTime}>{t('conference.hours_time')}</Text>
              </View>
            </View>
          </View>
        )}

        <View style={{ height: 90 }} />
      </ScrollView>

      {/* ─── Sticky Book Button ─── */}
      <View style={styles.reserveBar}>
        <TouchableOpacity style={styles.reserveBtn} activeOpacity={0.85} onPress={() => showContactAlert(t('conference.book_btn'), CONFERENCE_CONTACT)}>
          <Text style={styles.reserveText}>{t('conference.book_btn')}</Text>
        </TouchableOpacity>
      </View>

      <BackButton tint="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },

  /* ── Hero ── */
  hero: {
    minHeight: 280,
    justifyContent: 'flex-end',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.52)',
  },
  logoWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  logo: {
    width: 72,
    height: 40,
  },
  heroContent: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: BrandColors.white,
    marginBottom: 8,
  },
  heroSub: {
    fontSize: 13,
    fontWeight: '400',
    color: 'rgba(255,255,255,0.65)',
    letterSpacing: 0.3,
  },

  /* ── Tabs ── */
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: BrandColors.white,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
    gap: 8,
  },
  tabBtn: {
    flex: 1,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBtnActive: {
    backgroundColor: NAV_DARK,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#888',
  },
  tabLabelTwoLines: {
    fontSize: 11,
    lineHeight: 13,
    textAlign: 'center',
  },
  tabLabelActive: {
    color: BrandColors.white,
  },

  /* ── Photos ── */
  photosWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: PHOTO_GAP,
    paddingHorizontal: PHOTO_H_PAD,
    paddingTop: 20,
    paddingBottom: 20,
  },
  // Explicit width + height: aspectRatio on an Image inside the wrapping row
  // is ignored on iOS and the photo renders at its full 1600px size.
  photoTouch: {
    width: PHOTO_WIDTH,
    height: PHOTO_WIDTH,
    borderRadius: 12,
    overflow: 'hidden',
  },
  photo: {
    width: PHOTO_WIDTH,
    height: PHOTO_WIDTH,
  },

  /* ── Info ── */
  infoWrap: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  infoCard: {
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 16,
    padding: 20,
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: BrandColors.black,
    marginBottom: 16,
  },
  infoDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#e5e5e5',
    marginBottom: 16,
  },
  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scheduleDay: {
    fontSize: 14,
    fontWeight: '500',
    color: BrandColors.black,
  },
  scheduleTime: {
    fontSize: 14,
    fontWeight: '400',
    color: '#666',
  },

  /* ── Reserve button ── */
  reserveBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: BrandColors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 10,
  },
  reserveBtn: {
    backgroundColor: NAV_DARK,
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: 'center',
  },
  reserveText: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.gold,
    letterSpacing: 0.4,
  },
});
