import { View, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Text } from '@/components/ui/text';
import { BrandColors } from '@/constants/theme';
import type { MenuSection } from '@/constants/senator-menu';

const NEW_RED = '#d0312d';
const VEG_GREEN = '#7fa36b';
const DIVIDER = 'rgba(198, 156, 109, 0.4)';

interface TextMenuProps {
  sections: MenuSection[];
  /** Shown under every section, e.g. "Обслуживание 10%". */
  serviceNote?: string;
}

/** Restaurant menu as plain text: section, dish name, description and price. */
export function TextMenu({ sections, serviceNote }: TextMenuProps) {
  return (
    <View style={styles.wrap}>
      {sections.map((section, si) => {
        // Consecutive sections with the same title (tea card) share one heading
        const showTitle = si === 0 || sections[si - 1].title !== section.title;
        return (
          <View key={`${section.title}-${section.subtitle ?? si}`}>
            {showTitle && <Text style={styles.sectionTitle}>{section.title}</Text>}
            {(section.subtitle || section.priceHint) && (
              <View style={styles.subtitleRow}>
                <Text style={styles.subtitle}>{section.subtitle ?? ''}</Text>
                {!!section.priceHint && <Text style={styles.priceHint}>{section.priceHint}</Text>}
              </View>
            )}
            {section.items.map((item, ii) => (
              <View key={`${item.name}-${ii}`} style={styles.item}>
                <View style={styles.itemHeader}>
                  <View style={styles.itemNameWrap}>
                    {item.isNew && <Text style={styles.newTag}>New</Text>}
                    {item.vegetarian && (
                      <MaterialIcons name="eco" size={14} color={VEG_GREEN} style={styles.vegIcon} />
                    )}
                    <Text style={styles.itemName}>{item.name}</Text>
                  </View>
                  <Text style={styles.itemPrice}>{item.price}</Text>
                </View>
                {!!item.volume && <Text style={styles.itemVolume}>{item.volume}</Text>}
                {!!item.description && <Text style={styles.itemDesc}>{item.description}</Text>}
              </View>
            ))}
          </View>
        );
      })}
      {!!serviceNote && <Text style={styles.serviceNote}>{serviceNote}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 4,
    fontSize: 20,
    fontWeight: '300',
    letterSpacing: 1,
    textTransform: 'uppercase',
    textAlign: 'center',
    color: BrandColors.black,
  },
  subtitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: BrandColors.gold,
  },
  priceHint: {
    fontSize: 11,
    fontStyle: 'italic',
    color: 'rgba(0,0,0,0.55)',
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: DIVIDER,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  itemNameWrap: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  newTag: {
    marginRight: 6,
    fontSize: 11,
    fontWeight: '600',
    color: NEW_RED,
    textDecorationLine: 'underline',
  },
  vegIcon: {
    marginRight: 4,
  },
  itemName: {
    flexShrink: 1,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '500',
    color: BrandColors.black,
  },
  itemPrice: {
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '400',
    color: BrandColors.black,
  },
  itemVolume: {
    marginTop: 2,
    fontSize: 11,
    color: 'rgba(0,0,0,0.55)',
  },
  itemDesc: {
    marginTop: 3,
    fontSize: 12,
    lineHeight: 16,
    fontStyle: 'italic',
    color: 'rgba(0,0,0,0.6)',
  },
  serviceNote: {
    marginTop: 16,
    fontSize: 11,
    fontStyle: 'italic',
    textAlign: 'right',
    color: 'rgba(0,0,0,0.55)',
  },
});
