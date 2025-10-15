import { View, Image, StyleSheet, StatusBar, AppState, Linking, Text } from "react-native";
import React, { useEffect, useState } from 'react';
import { navigationRef, replace } from './navigationRef';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GameProvider } from "./src/context/GameContext"; 
import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen'; 
import AddShiftScreen from './src/screens/AddShiftScreen'; 
import SettingsScreen from './src/screens/SettingsScreen'; 
import StatsScreen from './src/screens/StatsScreen'; 

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require('./assets/tab/home.png');
const stats = require('./assets/tab/stats.png');
const settings = require('./assets/tab/settings.png');

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let tintColor = focused ? '#000' : '#fff';
          let label;

          if (route.name === "HomeTab") {
            icon = home;
            label = "Home";
          } else if (route.name === "Stats") {
            icon = stats;
            label = "stats";
          } else if (route.name === "Settings") {
            icon = settings;
            label = "Settings";
          } 
          
          return (
            <View style={[styles.iconWrapper, focused && styles.focusedBackground]}>
              <Image source={icon} style={[styles.icon, { tintColor }]} />
              <Text style={{ color: focused ? "#000000ff" : "#fff", fontSize: 12, marginTop: 4 }}>
                {label}
              </Text>
            </View>
          );
        },
        tabBarLabel: () => null, 
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: true, 
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Stats" component={StatsScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {
  
  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;

      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };

    Linking.getInitialURL().then(handleDeepLink);

    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });

    return () => subscription.remove();
  }, []);

  return (
    <GameProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar 
          barStyle="light-content" 
          backgroundColor="transparent" 
          translucent 
        />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Preview" component={PreviewScreen} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Home" component={TabNavigator} />
          <Stack.Screen name="AddShift" component={AddShiftScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GameProvider>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#3e3d3dff", 
    position: "absolute",
    height: 100,
    marginBottom: 20,
    borderRadius: 30,
  },
  iconWrapper: {
    marginTop: 60,
    width: 92, 
    height: 65,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {
    width: 92,
    height: 6,
    backgroundColor: "#BD286B",
    borderRadius: 3,
    marginTop: 20,
  },
  focusedBackground: {
    backgroundColor: '#9AE600',
    padding: 5,
    borderRadius: 18, 
    width: 92, 
    height: 65,
    alignItems: 'center',
  },
});
