import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import About from "../../screens/About";
import Ionicons from "@react-native-vector-icons/ionicons";
import Cart from "../../screens/Cart";
import Home from "../../screens/Home";
import DrawerNavigator from "../drawer/DrawerNavigator";
import { Drawer } from "react-native-paper";

const BottomTab = createBottomTabNavigator();

const BottomNavigator = () => {
    return (
        <BottomTab.Navigator screenOptions={{ headerShown: true }}  id="Drawer">
            <BottomTab.Screen name="Drawer Root" component={DrawerNavigator} options={{
                headerShown: false,
                tabBarIcon: ({focused, color, size}) => {
                return (
                     <Ionicons name="home-outline" style={{color: focused ? '#4F8EF7': 'black'}} size={size} color="#4F8EF7" />
                )
            }}}  />
            <BottomTab.Screen name="About" component={About} options={{
                tabBarIcon: ({focused, color, size}) => {
                return (
                     <Ionicons name="person-outline" style={{color: focused ? '#4F8EF7': 'black'}} size={size} color="#4F8EF7" />
                )
            }}} />
            <BottomTab.Screen name="cart" component={Cart} options={{tabBarIcon: ({focused, color, size}) => {
                return (
                     <Ionicons name="cart-outline" style={{color: focused ? '#4F8EF7': 'black'}} size={size} color="#4F8EF7" />
                )
            }}} />
        </BottomTab.Navigator>
    );
}

export default BottomNavigator;