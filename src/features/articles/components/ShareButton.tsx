import { View, TouchableOpacity, StyleSheet } from 'react-native';

import BookmarkButton from '../../bookmarks/components/BookmarkButton';
import type { Article } from '../../../shared/types/article';
import { MaterialDesignIcons as Icon } from '@react-native-vector-icons/material-design-icons';

interface ShareButtonProps {
  article: Article;
  onPress?: () => void;
}

const ShareButton: React.FC<ShareButtonProps> = ({ article, onPress }) => {
  return (
    <View style={styles.headerButtons}>
      <TouchableOpacity onPress={onPress} style={styles.headerButton}>
        <Icon name="share-outline" size={24} color="#ff6600" />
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
});

export default ShareButton;
