import React, { useCallback, useLayoutEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Share,
  Linking,
  StyleSheet,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../shared/types/navigation';
import { formatRelativeTime } from '../utils/formatTime';
import ShareButton from '../components/ShareButton';

type Props = NativeStackScreenProps<RootStackParamList, 'ArticleDetail'>;

const ArticleDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { article } = route.params;

  const handleShare = useCallback(async () => {
    await Share.share({
      title: article.title,
      url: article.url,
      message: `${article.title} - ${article.url}`,
    });
  }, [article]);

  const handleHeaderShare = useCallback(
    () => <ShareButton article={article} onPress={handleShare} />,
    [article, handleShare],
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      title: '',
      headerRight: handleHeaderShare,
    });
  }, [navigation, handleHeaderShare]);

  const handleOpenUrl = useCallback(() => {
    Linking.openURL(article.url);
  }, [article]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{article.title}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.label}>Author</Text>
          <Text style={styles.value}>{article.author}</Text>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.label}>Score</Text>
          <Text style={styles.scoreValue}>{article.score} points</Text>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.label}>Posted</Text>
          <Text style={styles.value}>{formatRelativeTime(article.time)}</Text>
        </View>

        <View style={styles.divider} />

        <TouchableOpacity onPress={handleOpenUrl}>
          <Text style={styles.label}>Source</Text>
          <Text style={styles.link} numberOfLines={2}>
            {article.url}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a1a',
    lineHeight: 30,
    marginBottom: 20,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  label: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  value: {
    fontSize: 14,
    color: '#1a1a1a',
  },
  scoreValue: {
    fontSize: 14,
    color: '#ff6600',
    fontWeight: '600',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#e0e0e0',
    marginVertical: 16,
  },
  link: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 4,
  },
});

export default ArticleDetailScreen;
