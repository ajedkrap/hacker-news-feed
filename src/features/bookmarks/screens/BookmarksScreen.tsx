import React, { useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import type { SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';


import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BookmarkStackParamList } from '../../../shared/types/navigation';
import { useBookmarkStore } from '../store/bookmarkStore';
import { Article } from '../../../shared/types/article';
import ArticleCard from '../../articles/components/ArticleCard';
import EmptyState from '../../../shared/components/EmptyState';

type Props = NativeStackScreenProps<BookmarkStackParamList, 'BookmarkList'>;

const BookmarksScreen: React.FC<Props> = ({ navigation }) => {
  const { bookmarks, removeBookmark } = useBookmarkStore();
  const openRowRef = useRef<SwipeableMethods | null>(null);

  const handlePress = useCallback(
    (article: Article) => {
      navigation.navigate('ArticleDetail', { article });
    },
    [navigation],
  );

  const renderRightActions = useCallback(
    (id: number) => (
      <TouchableOpacity
        style={styles.removeAction}
        onPress={() => removeBookmark(id)}
      >
        <Text style={styles.removeText}>Remove</Text>
      </TouchableOpacity>
    ),
    [removeBookmark],
  );

  const renderItem = useCallback(
    ({ item }: { item: Article }) => (
      <Swipeable
        ref={openRowRef}
        renderRightActions={() => renderRightActions(item.id)}
        onSwipeableWillOpen={() => {
          if (openRowRef.current && openRowRef.current !== null) {
            openRowRef.current.close();
          }
        }}
      >
        <ArticleCard article={item} onPress={handlePress} />
      </Swipeable>
    ),
    [handlePress, renderRightActions],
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
  removeAction: {
    backgroundColor: '#d32f2f',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
  },
  removeText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default BookmarksScreen;
