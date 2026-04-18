import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialDesignIcons as Icon } from '@react-native-vector-icons/material-design-icons';
import { colors, fonts, typography } from '../theme';

interface EmptyStateProps {
  message?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  message = 'No stories found',
}) => {
  return (
    <View style={styles.container}>
      <Icon name="inbox-outline" size={48} color="#999" />
      <Text style={styles.title}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    ...typography.body,
    fontFamily: fonts.semiBold,
    color: colors.textMuted,
  },
});

export default EmptyState;
