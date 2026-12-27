import { useCallback } from 'react';
import { Alert, Linking } from 'react-native';
import { useTranslation } from 'react-i18next';

export interface ContactInfo {
  phoneDisplay: string;
  phoneTel: string;
  whatsappUrl: string;
}

/** Hotel reception: used everywhere except Balkon, the conference hall and VIP. */
export const HOTEL_CONTACT: ContactInfo = {
  phoneDisplay: '+7 775 025 03 50',
  phoneTel: 'tel:+77750250350',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=77750250350',
};

/** Conference hall and VIP meeting room bookings. */
export const CONFERENCE_CONTACT: ContactInfo = {
  phoneDisplay: '+7 775 025 03 53',
  phoneTel: 'tel:+77750250353',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=77750250353',
};

export const BALKON_CONTACT: ContactInfo = {
  phoneDisplay: '+7 775 025 03 00',
  phoneTel: 'tel:+77750250300',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=77750250300',
};

export function useContactActions() {
  const { t } = useTranslation();

  const showContactAlert = useCallback((title?: string, contact: ContactInfo = HOTEL_CONTACT) => {
    Alert.alert(
      title ?? '',
      undefined,
      [
        { text: `${t('common.call')} ${contact.phoneDisplay}`, onPress: () => Linking.openURL(contact.phoneTel) },
        { text: t('common.whatsapp'), onPress: () => Linking.openURL(contact.whatsappUrl) },
        { text: t('common.cancel'), style: 'cancel' },
      ],
      { cancelable: true }
    );
  }, [t]);

  return { showContactAlert };
}
