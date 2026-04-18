import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import BookmarkButton from '../../bookmarks/components/BookmarkButton';
import type { Article } from '../../../shared/types/article';

interface ShareButtonProps {
  article: Article;
  onPress?: () => void;
}

const ShareButton: React.FC<ShareButtonProps> = ({ article, onPress }) => {
  return (
    <View style={styles.headerButtons}>
      <TouchableOpacity onPress={onPress} style={styles.headerButton}>
        <Text style={styles.shareIcon}>↗</Text>
      </TouchableOpacity>
      <BookmarkButton article={article} />
    </View>
  );
};

const styles = StyleSheet.create({
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerButton: {
    padding: 4,
  },
  shareIcon: {
    fontSize: 22,
    color: '#ff6600',
  },
});

export default ShareButton;
