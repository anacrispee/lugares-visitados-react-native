import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import useTheme from '../theme/useTheme';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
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
                initialRouteName="LoginScreen"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: theme.colors.bg
                    },
                    headerTintColor: theme.colors.primary,

                }}
            >
                <Stack.Screen
                    name="LoginScreen"
                    component={LoginScreen}
                    options={{ 
                        title: 'Acessar minha conta',
                        headerTitleStyle: {
                            fontSize: 11,
                            fontWeight: 'bold',
                            fontFamily: 'sans-serif',
                        }
                     }}
                />
                <Stack.Screen
                    name="RegisterScreen"
                    component={RegisterScreen}
                    options={{ 
                        title: 'Criar nova conta',
                        headerTitleStyle: {
                            fontSize: 11,
                            fontWeight: 'bold',
                            fontFamily: 'sans-serif',
                        }
                     }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}