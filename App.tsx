import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import {  useTheme  } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './src/navigator/stack/AuthNavigator';
import UserStackNavigator from './src/navigator/stack/UserNavigator';

function App(props: any) {
  const theme = useTheme();
  const isUserLoggedIn = true;
  console.log('App props', theme);
  return (
      <NavigationContainer>
        { isUserLoggedIn ? <UserStackNavigator/>:  <AuthNavigator/>  }
      </NavigationContainer>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
