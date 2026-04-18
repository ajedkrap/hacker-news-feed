import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useBookmarkStore } from '../store/bookmarkStore';
import { type Article } from '../../../shared/types/article';

interface BookmarkButtonProps {
  article: Article;
}

const BookmarkButton: React.FC<BookmarkButtonProps> = ({ article }) => {
  const { bookmarks, addBookmark, removeBookmark } = useBookmarkStore();
  const isBookmarked = bookmarks.some((b) => b.id === article.id);

  const handlePress = () => {
    if (isBookmarked) {
      removeBookmark(article.id);
    } else {
      addBookmark(article);
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.button}>
      <Text style={styles.icon}>{isBookmarked ? '★' : '☆'}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 4,
  },
  icon: {
    fontSize: 24,
    color: '#ff6600',
  },
});

export default BookmarkButton;
