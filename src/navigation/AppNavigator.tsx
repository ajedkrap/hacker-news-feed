import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  FeedStackParamList,
  BookmarkStackParamList,
  TabParamList,
} from '../shared/types/navigation';
import ArticleListScreen from '../features/articles/screens/ArticleListScreen';
import ArticleDetailScreen from '../features/articles/screens/ArticleDetailScreen';
import BookmarksScreen from '../features/bookmarks/screens/BookmarksScreen';
import {
  MaterialDesignIcons as Icon,
  MaterialDesignIconsIconName as IconName,
} from '@react-native-vector-icons/material-design-icons';

const FeedStack = createNativeStackNavigator<FeedStackParamList>();
const BookmarkStack = createNativeStackNavigator<BookmarkStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const FeedNavigator: React.FC = () => (
  <FeedStack.Navigator>
    <FeedStack.Screen
      name="ArticleList"
      component={ArticleListScreen}
      options={{ title: 'Top Stories' }}
    />
    <FeedStack.Screen
      name="ArticleDetail"
      component={ArticleDetailScreen}
      options={{ title: '' }}
    />
  </FeedStack.Navigator>
);

const BookmarkNavigator: React.FC = () => (
  <BookmarkStack.Navigator>
    <BookmarkStack.Screen
      name="BookmarkList"
      component={BookmarksScreen}
      options={{ title: 'Bookmarks' }}
    />
    <BookmarkStack.Screen
      name="ArticleDetail"
      component={ArticleDetailScreen}
      options={{ title: '' }}
    />
  </BookmarkStack.Navigator>
);

const AppNavigator: React.FC = () => {
  const generateIcon = (name: IconName, color: string) => {
    return <Icon name={name} size={24} color={color} />;
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#ff6600',
          tabBarInactiveTintColor: '#999',
        }}
      >
        <Tab.Screen
          name="FeedTab"
          component={FeedNavigator}
          options={{
            tabBarLabel: 'Feed',
            tabBarIcon: ({ color, focused }) =>
              generateIcon(
                focused ? 'newspaper-variant' : 'newspaper-variant-outline',
                color,
              ),
          }}
        />
        <Tab.Screen
          name="BookmarksTab"
          component={BookmarkNavigator}
          options={{
            tabBarLabel: 'Bookmarks',
            tabBarIcon: ({ color, focused }) =>
              generateIcon(focused ? 'bookmark' : 'bookmark-outline', color),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
