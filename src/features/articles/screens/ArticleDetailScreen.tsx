import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ArticleDetailScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text>Article Detail — TODO</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ArticleDetailScreen;
