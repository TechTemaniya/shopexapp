import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import About from '../../screens/About';
import DrawerNavigator from '../drawer/DrawerNavigator';
import ProductDetailScreen from '../../screens/ProductDetailScreen';
import Cart from '../../screens/Cart';
import BottomNavigator from '../bottom/BottomNavigator';


const UserStack = createNativeStackNavigator();

const UserStackNavigator = () => {
  return (
    <UserStack.Navigator screenOptions={{ headerShown: true }}>
      <UserStack.Screen name="Bottom Root" component={BottomNavigator} options={{headerShown: false}} />
      {/* Global screens accessible from ANYWHERE */}
      <UserStack.Screen name="Details" component={ProductDetailScreen}  />
      <UserStack.Screen name="About" component={About}   />
      <UserStack.Screen name="Cart" component={Cart}   />
    </UserStack.Navigator>
  );
}

export default UserStackNavigator;