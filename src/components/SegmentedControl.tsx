import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '@constants/colors';

interface SegmentedControlProps<T extends string> {
  options: T[];
  value: T;
  onValueChange: (value: T) => void;
}

const SegmentedControl = <T extends string>(
  {
    options,
    value,
    onValueChange,
  }: SegmentedControlProps<T>,
) => {
  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          style={[styles.button, value === option && styles.selectedButton]}
          onPress={() => onValueChange(option)}
        >
          <Text style={[styles.buttonText, value === option && styles.selectedButtonText]}>
            {option}
          </Text>
          {value === option && <View style={styles.underline} />}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingHorizontal: 16,
    paddingVertical: 8,
    columnGap: 12,
  },
  button: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    position: 'relative',
  },
  selectedButton: {},
  buttonText: {
    fontSize: 14,
    color: colors.gray,
    letterSpacing: 0,
    fontWeight: '400',
  },
  selectedButtonText: {
    color: colors.primary,
  },
  underline: {
    position: 'absolute',
    bottom: -1,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.primary,
  },
});

export default SegmentedControl;
