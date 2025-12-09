import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { StyleSheet } from 'react-native'
import BottomNavigator from "../bottom/BottomNavigator";
import About from "../../screens/About";
import Cart from "../../screens/Cart";
import CustomDrawer from "./CustomDrawerNavigator";
import Home from "../../screens/Home";

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
    return (
        <Drawer.Navigator
          
            drawerContent={(props) => <CustomDrawer {...props} />}
            screenOptions={{
                drawerStyle: {
                    width: 260,
                },
                drawerType: 'front',
                overlayColor: 'transparent',
                headerShown: true
            }}
        >
            <Drawer.Screen name="homeTab" component={Home} />
            <Drawer.Screen name="aboutTab" component={About} />
            <Drawer.Screen name="cartTab" component={Cart} />
        </Drawer.Navigator>

    );
};


export default DrawerNavigator;

const styles = StyleSheet.create({

});