import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Rating({
  defaultValue = 0,
  max = 5,
  size = 28,
  filledColor = 'deeppink',
  emptyColor = '#fff',
  containerStyle,
  onChange,
}) {
  const [value, setValue] = useState(
    Math.max(0, Math.min(Number(defaultValue) || 0, max))
  );

  const handlePress = (i) => {
    setValue(i);
    onChange?.(i);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {Array.from({ length: max }, (_, idx) => {
        const i = idx + 1;
        const filled = i <= value;
        return (
          <TouchableOpacity key={i} onPress={() => handlePress(i)} activeOpacity={0.7}>
            <Ionicons
              name={filled ? 'heart' : 'heart-outline'}
              size={size}
              color={filled ? filledColor : emptyColor}
              style={styles.heart}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(223, 0, 130, 0.3)',
    flexDirection: 'row',
  },
  heart: { marginHorizontal: 3 },
});
