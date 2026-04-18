import React, {
  useEffect,
  useCallback,
  useRef,
  useState,
  useMemo,
} from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  TextInput,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FeedStackParamList } from '../../../shared/types/navigation';
import type { Article } from '../../../shared/types/article';
import { useArticles } from '../hooks/useArticles';
import { useDebounce } from '../hooks/useDebounce';
import ArticleCard from '../components/ArticleCard';
import SortToggle from '../components/SortToggle';
import SkeletonLoader from '../components/SkeletonLoader';
import ErrorState from '../../../shared/components/ErrorState';
import EmptyState from '../../../shared/components/EmptyState';
import { colors, typography } from '../../../shared/theme';

type Props = NativeStackScreenProps<FeedStackParamList, 'ArticleList'>;

const ITEM_HEIGHT = 88; // approximate row height for getItemLayout

const ArticleListScreen: React.FC<Props> = ({ navigation }) => {
  const {
    articles,
    sortOption,
    isLoading,
    isRefreshing,
    error,
    loadArticles,
    refreshArticles,
    setSortOption,
  } = useArticles();

  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce<string>(searchQuery, 500);

  const filteredArticles = useMemo(() => {
    return debouncedQuery
      ? articles.filter(a =>
          a.title.toLowerCase().includes(debouncedQuery.toLowerCase()),
        )
      : articles;
  }, [articles, debouncedQuery]);

  const flatListRef = useRef<FlatList<Article>>(null);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  const handlePress = useCallback(
    (article: Article) => {
      navigation.navigate('ArticleDetail', { article });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Article }) => (
      <ArticleCard article={item} onPress={handlePress} />
    ),
    [handlePress],
  );

  const keyExtractor = useCallback((item: Article) => item.id.toString(), []);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  // Loading state — first load
  if (isLoading && articles.length === 0) {
    return <SkeletonLoader />;
  }

  // Error state — no data loaded
  if (error && articles.length === 0) {
    return <ErrorState message={error} onRetry={loadArticles} />;
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search stories..."
        placeholderTextColor="#999"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <SortToggle current={sortOption} onToggle={setSortOption} />
      <FlatList
        ref={flatListRef}
        data={filteredArticles}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refreshArticles}
            tintColor="#ff6600"
          />
        }
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={articles.length === 0 && styles.emptyList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyList: {
    flex: 1,
  },
  searchInput: {
    ...typography.body,
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
});

export default ArticleListScreen;
