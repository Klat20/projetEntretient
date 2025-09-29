import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppProvider } from './AppContext';
import { NotificationProvider } from './NotificationContext';
import './global.css'
import Enregitre from './frontEnd/enregistre';
import Affiche from './frontEnd/affiche';
import { Provider as PaperProvider } from 'react-native-paper';



//  fonction qui me permet de navigue vers une autre page
export default function App() {
  
  const Stack = createNativeStackNavigator();

  
  return (
    <AppProvider>
    <NotificationProvider>
      <NavigationContainer>
        <Stack.Navigator
          // retirer le nom de la page sur lequel je suis
          screenOptions={{ headerShown: true }}>
          
          <Stack.Screen name="Home" component={Enregitre} />
          <Stack.Screen name="affiche" component={Affiche} />
          
        </Stack.Navigator>
      </NavigationContainer>
    </NotificationProvider>
    </AppProvider>
  );
}


