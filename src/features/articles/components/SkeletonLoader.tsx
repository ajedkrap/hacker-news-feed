import React from 'react';
import { View, StyleSheet } from 'react-native';

const SkeletonItem: React.FC = () => (
  <View style={styles.item}>
    <View style={styles.faviconPlaceholder} />
    <View style={styles.content}>
      <View style={[styles.line, { width: '90%' }]} />
      <View style={[styles.line, { width: '60%', marginTop: 8 }]} />
      <View style={[styles.line, { width: '40%', marginTop: 8 }]} />
    </View>
  </View>
);

const SkeletonLoader: React.FC = () => (
  <View>
    {Array.from({ length: 8 }).map((_, index) => (
      <SkeletonItem key={index} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  faviconPlaceholder: {
    width: 32,
    height: 32,
    borderRadius: 4,
    backgroundColor: '#e8e8e8',
    marginRight: 12,
  },
  content: { flex: 1, paddingVertical: 2 },
  line: {
    height: 14,
    backgroundColor: '#e8e8e8',
    borderRadius: 4,
  },
});

export default SkeletonLoader;
