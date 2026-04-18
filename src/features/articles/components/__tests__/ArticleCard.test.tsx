import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ArticleCard from '../ArticleCard';
import { Article } from '../../../../shared/types/article';

const mockArticle: Article = {
  id: 123,
  title: 'Test Article Title',
  url: 'https://example.com/article',
  author: 'testuser',
  score: 42,
  time: Math.floor(Date.now() / 1000) - 3600, // 1 hour ago
  domain: 'example.com',
};

describe('ArticleCard', () => {
  it('renders article title, domain, and score', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <ArticleCard article={mockArticle} onPress={onPress} />,
    );

    expect(getByText('Test Article Title')).toBeTruthy();
    expect(getByText('example.com')).toBeTruthy();
    expect(getByText('42 pts')).toBeTruthy();
  });

  it('calls onPress with the article when tapped', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <ArticleCard article={mockArticle} onPress={onPress} />,
    );

    fireEvent.press(getByText('Test Article Title'));
    expect(onPress).toHaveBeenCalledWith(mockArticle);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
