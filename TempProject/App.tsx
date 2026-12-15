import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider } from 'react-redux';

import { store } from './src/app/store';
import TopicScreen from './src/screens/TopicScreen';
import AboutScreen from './src/screens/AboutScreen';
import CatalogScreen from './src/screens/CatalogScreen';
import FavoritesScreen from './src/features/favorites/ui/FavoritesScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const linking = {
  prefixes: [
    'exp+tempproject://',
    'exptempproject://',
    'tempproject://',
  ],
  config: {
    screens: {
      Topic: 'motorcycle/:id',
    },
  },
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Tab.Screen
        name="Каталог"
        component={CatalogScreen}
        options={{
          headerTitle: '🏍 MotoGuide 🏍',
          tabBarLabel: 'Каталог',
        }}
      />
      <Tab.Screen
        name="Избранное"
        component={FavoritesScreen}
        options={{ headerTitle: '♥ Избранное ♥' }}
      />
      <Tab.Screen
        name="О приложении"
        component={AboutScreen}
        options={{ headerTitle: '📄 Приложение 📄' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer linking={linking}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={Tabs} />
          <Stack.Screen
            name="Topic"
            component={TopicScreen}
            options={{
              headerShown: true,
              title: 'Карточка',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}