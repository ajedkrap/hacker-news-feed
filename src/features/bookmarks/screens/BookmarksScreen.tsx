import React, { useCallback } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BookmarkStackParamList } from '../../../shared/types/navigation';
import { useBookmarkStore } from '../store/bookmarkStore';
import { Article } from '../../../shared/types/article';
import ArticleCard from '../../articles/components/ArticleCard';
import EmptyState from '../../../shared/components/EmptyState';

type Props = NativeStackScreenProps<BookmarkStackParamList, 'BookmarkList'>;

const BookmarksScreen: React.FC<Props> = ({ navigation }) => {
  const { bookmarks, removeBookmark } = useBookmarkStore();

  const handlePress = useCallback(
    (article: Article) => {
      navigation.navigate('ArticleDetail', { article });
    },
    [navigation],
  );

  const handleLongPress = useCallback(
    (article: Article) => {
      Alert.alert(
        'Remove Bookmark',
        `Remove "${article.title}" from bookmarks?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Remove',
            style: 'destructive',
            onPress: () => removeBookmark(article.id),
          },
        ],
      );
    },
    [removeBookmark],
  );

  const renderItem = useCallback(
    ({ item }: { item: Article }) => (
      <TouchableOpacity onLongPress={() => handleLongPress(item)}>
        <ArticleCard article={item} onPress={handlePress} />
      </TouchableOpacity>
    ),
    [handlePress, handleLongPress],
  );

  const keyExtractor = useCallback((item: Article) => item.id.toString(), []);

  return (
    <View style={styles.container}>
      <FlatList
        data={bookmarks}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={<EmptyState message="No bookmarks yet" />}
        contentContainerStyle={bookmarks.length === 0 && styles.emptyList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  emptyList: { flex: 1 },
});

export default BookmarksScreen;
