// https://github.com/ReactiveKoding/customtabbar

import React, { useRef } from "react";
import { Animated, View } from "react-native";
import "react-native-gesture-handler";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesome5 } from "@expo/vector-icons";
import { HomeScreen } from "../Screens/HomeScreen";
import { RunningScreen } from "../Screens/RunningScreen";
import { BikingScreen } from "../Screens/BikingScreen";
import { SwimmingScreen } from "../Screens/SwimmingScreen";
import styles, { getWidth } from "../../assets/styles";
import { ButtonView } from "../Components/ButtonComponent.js";

const Tab = createBottomTabNavigator();

export function AllTabs() {
  const tabOffsetValue = useRef(new Animated.Value(0)).current;

  return (
    <NavigationContainer>
      <Tab.Navigator
        tabBarOptions={{
          showLabel: false,
          style: styles.bottomBar,
        }}
      >
        <Tab.Screen
          name={"HomeScreen"}
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.icon}>
                <FontAwesome5
                  name="home"
                  size={20}
                  color={focused ? "red" : "gray"}
                />
              </View>
            ),
          }}
          listeners={() => ({
            tabPress: () => {
              Animated.spring(tabOffsetValue, {
                toValue: 0,
                useNativeDriver: true,
              }).start();
            },
          })}
        ></Tab.Screen>

        <Tab.Screen
          name={"Running"}
          component={RunningScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.icon}>
                <FontAwesome5
                  name="running"
                  size={20}
                  color={focused ? "red" : "gray"}
                />
              </View>
            ),
          }}
          listeners={() => ({
            tabPress: () => {
              Animated.spring(tabOffsetValue, {
                toValue: getWidth(),
                useNativeDriver: true,
              }).start();
            },
          })}
        ></Tab.Screen>

        <Tab.Screen
          name={"ActionButton"}
          component={""}
          options={{
            tabBarIcon: () => <ButtonView />,
          }}
        ></Tab.Screen>

        <Tab.Screen
          name={"Bikings"}
          component={BikingScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.icon}>
                <FontAwesome5
                  name="biking"
                  size={20}
                  color={focused ? "red" : "gray"}
                />
              </View>
            ),
          }}
          listeners={() => ({
            tabPress: () => {
              Animated.spring(tabOffsetValue, {
                toValue: getWidth() * 3,
                useNativeDriver: true,
              }).start();
            },
          })}
        ></Tab.Screen>

        <Tab.Screen
          name={"Swimming"}
          component={SwimmingScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.icon}>
                <FontAwesome5
                  name="swimmer"
                  size={20}
                  color={focused ? "red" : "gray"}
                />
              </View>
            ),
          }}
          listeners={() => ({
            tabPress: () => {
              Animated.spring(tabOffsetValue, {
                toValue: getWidth() * 4,
                useNativeDriver: true,
              }).start();
            },
          })}
        ></Tab.Screen>
      </Tab.Navigator>
      <Animated.View
        style={{
          ...styles.buttomMarker,
          transform: [{ translateX: tabOffsetValue }],
        }}
      ></Animated.View>
    </NavigationContainer>
  );
}
