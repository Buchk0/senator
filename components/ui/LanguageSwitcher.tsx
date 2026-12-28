import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { BrandColors } from '@/constants/theme';
import { SupportedLanguage, SUPPORTED_LANGUAGES } from '@/hooks/use-language';

interface Props {
  activeLanguage: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
}

export function LanguageSwitcher({ activeLanguage, onLanguageChange }: Props) {
  return (
    <View style={styles.switcher}>
      {SUPPORTED_LANGUAGES.map((lang) => (
        <TouchableOpacity
          key={lang}
          style={[styles.btn, activeLanguage === lang && styles.btnActive]}
          onPress={() => onLanguageChange(lang)}
          activeOpacity={0.8}
        >
          <Text style={[styles.text, activeLanguage === lang && styles.textActive]}>
            {lang.toUpperCase()}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// Sizes are 15% smaller than the original design (padding 6/10/8, font 13)
const styles = StyleSheet.create({
  switcher: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 50,
    borderWidth: 1,
    borderColor: BrandColors.gold,
    padding: 5,
    alignSelf: 'center',
  },
  btn: {
    paddingHorizontal: 8.5,
    paddingVertical: 7,
    borderRadius: 50,
  },
  btnActive: {
    backgroundColor: BrandColors.white,
  },
  text: {
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    fontSize: 11,
  },
  textActive: {
    color: '#1d0f06',
  },
});
