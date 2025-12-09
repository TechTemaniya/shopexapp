/**
 * @format
 */

import { AppRegistry, StatusBar } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MD3LightTheme as DefaultTheme, PaperProvider } from 'react-native-paper';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#001F3F',
    secondary: '#fff',
  },
};

AppRegistry.registerComponent(appName, () => () => (
    <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <PaperProvider theme={theme}>
            <App />
        </PaperProvider>
    </SafeAreaProvider>
));
