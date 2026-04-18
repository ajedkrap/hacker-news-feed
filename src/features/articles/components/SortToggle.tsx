import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SortOption } from '../../../shared/types/article';
import { colors, fonts, typography } from '../../../shared/theme';

interface SortToggleProps {
  current: SortOption;
  onToggle: (option: SortOption) => void;
}

const SortToggle: React.FC<SortToggleProps> = ({ current, onToggle }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, current === 'score' && styles.active]}
        onPress={() => onToggle('score')}
      >
        <Text style={[styles.text, current === 'score' && styles.activeText]}>
          Top
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, current === 'time' && styles.active]}
        onPress={() => onToggle('time')}
      >
        <Text style={[styles.text, current === 'time' && styles.activeText]}>
          New
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    gap: 8,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
  },
  active: {
    backgroundColor: colors.primary,
  },
  text: {
    ...typography.body,
    fontFamily: fonts.semiBold,
    color: colors.textSecondary,
  },
  activeText: {
    color: '#fff',
  },
});

export default memo(SortToggle);
