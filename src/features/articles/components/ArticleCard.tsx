import React, { memo } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Article } from '../../../shared/types/article';
import { formatRelativeTime } from '../utils/formatTime';
import { colors, fonts, typography } from '../../../shared/theme';

interface ArticleCardProps {
  article: Article;
  onPress: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(article)}>
      <Image
        source={{
          uri: `https://www.google.com/s2/favicons?domain=${article.domain}&sz=64`,
        }}
        style={styles.favicon}
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.domain}>{article.domain}</Text>
          <Text style={styles.separator}>·</Text>
          <Text style={styles.score}>{article.score} pts</Text>
          <Text style={styles.separator}>·</Text>
          <Text style={styles.time}>{formatRelativeTime(article.time)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  favicon: {
    width: 32,
    height: 32,
    borderRadius: 4,
    marginRight: 12,
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  title: {
    ...typography.subheading,
    color: colors.text,
  },
  domain: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  score: {
    ...typography.caption,
    color: colors.primary,
    fontFamily: fonts.semiBold,
  },
  time: {
    ...typography.caption,
    color: colors.textMuted,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  separator: {
    marginHorizontal: 6,
    color: '#999',
  },
});

// memo prevents re-render if article data hasn't changed
export default memo(ArticleCard);
