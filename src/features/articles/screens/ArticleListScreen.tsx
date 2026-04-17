import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ArticleListScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text>Article List — TODO</Text>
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

export default ArticleListScreen;
