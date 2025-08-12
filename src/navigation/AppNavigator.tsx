import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';
import TabNavigator from './TabNavigator';
import { Colors } from '../constants/colors';

// 仮のスクリーンインポート（後で実装）
// import OnboardingScreen from '../screens/Onboarding/OnboardingScreen';
// import DreamDetailScreen from '../screens/DreamDetail/DreamDetailScreen';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  // TODO: オンボーディング完了フラグをチェック
  const hasCompletedOnboarding = true;

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={hasCompletedOnboarding ? 'Main' : 'Onboarding'}
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: Colors.background.light },
        }}
      >
        <Stack.Screen name="Main" component={TabNavigator} />
        {/* <Stack.Screen name="Onboarding" component={OnboardingScreen} /> */}
        {/* <Stack.Screen 
          name="DreamDetail" 
          component={DreamDetailScreen}
          options={{
            headerShown: true,
            headerTitle: '夢の詳細',
            headerStyle: {
              backgroundColor: Colors.background.card,
            },
            headerTintColor: Colors.text.primary,
          }}
        /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;