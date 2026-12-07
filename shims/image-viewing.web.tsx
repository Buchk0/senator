import React from 'react';
import { Modal, View, Image, Pressable, StyleSheet, Dimensions } from 'react-native';

type ImageSource = { uri?: string } | number;

type Props = {
  images: ImageSource[];
  imageIndex: number;
  visible: boolean;
  onRequestClose: () => void;
  HeaderComponent?: React.ComponentType<any> | (() => React.ReactElement);
};

// Minimal web-compatible replacement for react-native-image-viewing,
// which ships only iOS/Android native variants and crashes on web.
export default function ImageViewing({
  images,
  imageIndex,
  visible,
  onRequestClose,
  HeaderComponent,
}: Props) {
  const source = images?.[imageIndex];
  if (!visible || !source) return null;

  return (
    <Modal visible={visible} transparent onRequestClose={onRequestClose}>
      <View style={styles.backdrop}>
        {HeaderComponent ? <HeaderComponent imageIndex={imageIndex} /> : null}
        <Pressable style={styles.fill} onPress={onRequestClose}>
          <Image source={source as any} style={styles.image} resizeMode="contain" />
        </Pressable>
      </View>
    </Modal>
  );
}

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.95)' },
  fill: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width, height: height * 0.9 },
});
