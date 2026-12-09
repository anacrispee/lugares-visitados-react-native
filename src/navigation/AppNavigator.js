import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import useTheme from '../theme/useTheme';

import VisitedPlacesScreen from '../screens/VisitedPlacesScreen';
import PlaceDetailsScreen from '../screens/PlaceDetailsScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const { theme } = useTheme();

    const navTheme = {
        ...DefaultTheme,
        colors: {
            ...DefaultTheme.colors,
            background: theme.colors.bg,
            card: theme.colors.surface,
            text: theme.colors.text,
            border: theme.colors.outline,
            notification: theme.colors.error
        }
    };  

    return (
        <NavigationContainer theme={navTheme}>
            <Stack.Navigator
                initialRouteName="VisitedPlacesScren"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: theme.colors.bg
                    },
                    headerTintColor: theme.colors.primary,

                }}
            >
                <Stack.Screen
                    name="VisitedPlacesScren"
                    component={VisitedPlacesScreen}
                    options={{ 
                        title: 'MEU DIÁRIO DE VIAGENS',
                        headerTitleStyle: {
                            fontSize: 11,
                            fontWeight: 'bold',
                            fontFamily: 'sans-serif',
                        }
                     }}
                />
                <Stack.Screen
                    name="PlaceDetailsScreen"
                    component={PlaceDetailsScreen}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}