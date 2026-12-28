import { View, TouchableOpacity, StyleSheet, Platform, useWindowDimensions } from 'react-native';
import { Text } from '@/components/ui/text';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { router, usePathname } from 'expo-router';
import { BrandColors } from '@/constants/theme';

const NAV_DARK = '#1d0f06';
const LABEL_MAX_FONT_SCALE = 1;
// iPhones with a home indicator report a ~34px inset, which left the bar
// floating too high; this keeps it just clear of the indicator.
const IOS_HOME_INDICATOR_PADDING = 20;
const BAR_H_PAD = 8;
const TAB_GAP = 6;
// Square tabs: same size for every item, capped so they don't balloon on tablets
const MAX_TAB_SIZE = 80;
// Tabs are a bit lower than they are wide
const TAB_HEIGHT_RATIO = 0.85;

type TabSpec = {
  key: string;
  icon: number;
  iconActive: number;
  label: string;
  subLabel?: string;
  route: string;
  matchPrefix: string;
};

const TABS: TabSpec[] = [
  { key: 'home',    icon: require('@/assets/images/navbar/nav-home-black.svg'),    iconActive: require('@/assets/images/navbar/nav-home-white.svg'),    label: 'Home',           route: '/(tabs)',                     matchPrefix: '/' },
  { key: 'hotel',   icon: require('@/assets/images/navbar/nav-hotel-black.svg'),   iconActive: require('@/assets/images/navbar/nav-hotel-white.svg'),   label: 'Hotel',          route: '/(tabs)/hotel',               matchPrefix: '/hotel' },
  { key: 'senator', icon: require('@/assets/images/navbar/nav-senator-black.svg'), iconActive: require('@/assets/images/navbar/nav-senator-white.svg'), label: 'Restaurants', subLabel: 'SENATOR', route: '/(tabs)/restaurants/senator', matchPrefix: '/restaurants/senator' },
  { key: 'balkon',  icon: require('@/assets/images/navbar/nav-balkon-black.svg'),  iconActive: require('@/assets/images/navbar/nav-balkon-white.svg'),  label: 'Restaurants', subLabel: 'BALKON',  route: '/(tabs)/restaurants/balkon',  matchPrefix: '/restaurants/balkon' },
  { key: 'profile', icon: require('@/assets/images/navbar/nav-profile-black.svg'), iconActive: require('@/assets/images/navbar/nav-profile-white.svg'), label: 'Profile',       route: '/(tabs)/profile',             matchPrefix: '/profile' },
];

function getActiveKey(pathname: string): string {
  if (pathname.startsWith('/restaurants/senator')) return 'senator';
  if (pathname.startsWith('/restaurants/balkon')) return 'balkon';
  if (pathname.startsWith('/hotel')) return 'hotel';
  if (pathname.startsWith('/profile')) return 'profile';
  if (pathname === '/' || pathname === '') return 'home';
  // Screens opened from the home quick-access buttons keep Home highlighted.
  if (pathname.startsWith('/promotions') || pathname.startsWith('/events') || pathname.startsWith('/photos')) return 'home';
  return '';
}

export function CustomTabBar(_: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const activeKey = getActiveKey(pathname);
  const { width: screenWidth } = useWindowDimensions();
  const tabSize = Math.min(
    MAX_TAB_SIZE,
    Math.floor((screenWidth - BAR_H_PAD * 2 - TAB_GAP * (TABS.length - 1)) / TABS.length),
  );
  const paddingBottom = Platform.OS === 'ios' && insets.bottom > 0
    ? IOS_HOME_INDICATOR_PADDING
    : insets.bottom + 8;

  return (
    <View style={[styles.container, { paddingBottom }]}>
      {TABS.map((tab) => {
        const isFocused = activeKey === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => router.push(tab.route as any)}
            style={[styles.tab, { width: tabSize, height: Math.round(tabSize * TAB_HEIGHT_RATIO) }]}
            activeOpacity={0.7}
          >
            <View style={[styles.pill, isFocused && styles.pillActive]}>
              <Image
                source={isFocused ? tab.iconActive : tab.icon}
                style={styles.icon}
                contentFit="contain"
              />
              <View>
                <Text style={[styles.label, isFocused && styles.labelActive]} numberOfLines={1} maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}>
                  {tab.label}
                </Text>
                {tab.subLabel && (
                  <Text style={[styles.label, isFocused && styles.labelActive]} numberOfLines={1} maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}>
                    {tab.subLabel}
                  </Text>
                )}
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: TAB_GAP,
    backgroundColor: BrandColors.white,
    paddingTop: 12,
    paddingHorizontal: BAR_H_PAD,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 10,
  },
  tab: {},
  pill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
    borderRadius: 14,
    overflow: 'hidden',
    gap: 5,
  },
  pillActive: {
    backgroundColor: NAV_DARK,
  },
  icon: {
    width: 22,
    height: 22,
  },
  label: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: '500',
    textAlign: 'center',
    color: BrandColors.black,
  },
  labelActive: {
    color: BrandColors.white,
  },
});
