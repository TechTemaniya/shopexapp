import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../../screens/auth/LoginScreen";
import RegisterationScreen from "../../screens/auth/RegisterationScreen";

const Stack = createNativeStackNavigator();

const AuthNavigator = () => {
    return (
        <Stack.Navigator initialRouteName="login" >
            <Stack.Screen name='login' component={LoginScreen} options={{headerShown: false}} />
            <Stack.Screen name='registration' component={RegisterationScreen}/>
        </Stack.Navigator>
    );
};

export default AuthNavigator;