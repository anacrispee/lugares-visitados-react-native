import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import VisitedPlacesScreen from '../screens/VisitedPlacesScreen';
import PlaceDetailsScreen from '../screens/PlaceDetailsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="VisitedPlacesScren">
                <Stack.Screen
                 name="VisitedPlacesScren" 
                 component={VisitedPlacesScreen} 
                 options={{ title: 'Lugares Visitados' }}
                 />
                <Stack.Screen
                 name="PlaceDetailsScreen" 
                 component={PlaceDetailsScreen} 
                 options={{ title: 'Detalhes do Lugar' }}
                 />
            </Stack.Navigator>
        </NavigationContainer>
    );
}