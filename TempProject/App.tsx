import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { store } from './src/app/store';
import TopicScreen from './src/screens/TopicScreen';
import AboutScreen from './src/screens/AboutScreen';
import CatalogScreen from './src/screens/CatalogScreen';
import CameraScreen from './src/screens/CameraScreen';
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
        tabBarLabelStyle: { fontSize: 12, textAlign: 'center' },
        tabBarItemStyle: { justifyContent: 'center', alignItems: 'center' },
      }}
    >
      <Tab.Screen
        name="Каталог"
        component={CatalogScreen}
        options={{
          headerTitle: '🏍 MotoGuide 🏍',
          tabBarLabel: 'Каталог',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Камера"
        component={CameraScreen}
        options={{
          headerTitle: '📷 Камера 📷',
          tabBarLabel: 'Камера',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="camera" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Избранное"
        component={FavoritesScreen}
        options={{
          headerTitle: '❤️ Избранное ❤️',
          tabBarLabel: 'Избранное',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="О приложении"
        component={AboutScreen}
        options={{
          headerTitle: '📄 Приложение 📄',
          tabBarLabel: 'О приложении',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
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
    </GestureHandlerRootView>
  );
}