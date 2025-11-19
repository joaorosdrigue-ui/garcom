import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ThemeProvider } from 'styled-components/native';
import AuthNavigator from './src/navigation/AuthNavigator';
import AppNavigator from './src/navigation/AppNavigator';
import { colors, typography } from './src/styles/theme';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Defina como `true` para testar o fluxo do aplicativo

  return (
    <ThemeProvider theme={{ colors, typography }}>
      <NavigationContainer>
        {isLoggedIn ? <AppNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </ThemeProvider>
  );
};

export default App;
