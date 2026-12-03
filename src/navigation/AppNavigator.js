import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import VisitedPlacesScreen from '../screens/VisitedPlacesScreen';
import PlaceDetailsScreen from '../screens/PlaceDetailsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Lugares Visitados">
                <Stack.Screen name="Lugares Visitados" component={VisitedPlacesScreen} />
                <Stack.Screen name="Detalhes do Lugar" component={PlaceDetailsScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}