import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform } from 'react-native';
import { MainTabParamList } from './types';
import { Colors } from '../constants/colors';

// 仮のスクリーンインポート（後で実装）
import HomeScreen from '../screens/Home/HomeScreen';
import DreamEntryScreen from '../screens/DreamEntry/DreamEntryScreen';
import MemoryPalaceScreen from '../screens/MemoryPalace/MemoryPalaceScreen';
import AnalyticsScreen from '../screens/Analytics/AnalyticsScreen';
import SettingsScreen from '../screens/Settings/SettingsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.text.secondary,
        tabBarStyle: {
          backgroundColor: Colors.background.card,
          borderTopWidth: 1,
          borderTopColor: Colors.ui.border,
          paddingBottom: Platform.OS === 'ios' ? 20 : 10,
          paddingTop: 10,
          height: Platform.OS === 'ios' ? 80 : 65,
        },
        headerStyle: {
          backgroundColor: Colors.background.card,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.ui.border,
        },
        headerTintColor: Colors.text.primary,
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'ホーム',
          tabBarLabel: 'ホーム',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="home" size={size} color={color} />
          // ),
        }}
      />
      <Tab.Screen
        name="DreamEntry"
        component={DreamEntryScreen}
        options={{
          title: '夢を記録',
          tabBarLabel: '記録',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="add-circle" size={size} color={color} />
          // ),
        }}
      />
      <Tab.Screen
        name="MemoryPalace"
        component={MemoryPalaceScreen}
        options={{
          title: 'メモリーパレス',
          tabBarLabel: 'パレス',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="layers" size={size} color={color} />
          // ),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          title: '分析',
          tabBarLabel: '分析',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="analytics" size={size} color={color} />
          // ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: '設定',
          tabBarLabel: '設定',
          // tabBarIcon: ({ color, size }) => (
          //   <Icon name="settings" size={size} color={color} />
          // ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;