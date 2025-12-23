import { View, StyleSheet } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "./screens/HomeScreen";
import SavePassword from "./screens/SavePassword";



const Tab = createBottomTabNavigator();


export default function App() {
  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar style="light" />
        {/* <HomeScreen/> */}
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarStyle: {
                backgroundColor: "#000",
                sceneContainerStyle: { backgroundColor: "#000" },
              },
              tabBarActiveTintColor: "#1E88E5",
              tabBarInactiveTintColor: "#777",
            }}
          >
            <Tab.Screen
              name="Home"
              component={HomeScreen}
            />

            <Tab.Screen
              name="Password"
              component={SavePassword}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
});
