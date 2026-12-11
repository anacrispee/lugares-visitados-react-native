import { useState } from 'react';
import { View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BaseContainer from '../components/BaseContainer';
import Input, { getValidationError } from '../components/Input';
import AppAlert from '../components/AppAlert';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import ScreenTitle from '../components/ScreenTitle';
import { spacing } from '../theme/spacing';

import { useUser } from '../contexts/UserContext';

import { login } from '../service/auth.services';

export default function LoginScreen({ navigation }) {

    const { setIsLoggedIn, setName } = useUser();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showValidationErrors, setShowValidationErrors] = useState(false);
    const [alert, setAlert] = useState(null);
    const isLoginDisabled =
        !email.trim() ||
        !password.trim() ||
        Boolean(getValidationError('email', email));

    const handleLogin = () => {
        setShowValidationErrors(true);
        if (isLoginDisabled) {
            return;
        }

        login({
            email: email,
            password: password
        }).then(res => {
            if (res?.user) {
                setIsLoggedIn(true);
                AsyncStorage.setItem('@TOKEN_KEY', res.accessToken).then();
            } else {
                setAlert({
                    title: 'Erro',
                    message: 'Não foi possível fazer o login. Tente novamente.',
                });
            }
        });
    }

    const closeAlert = () => setAlert(null);

    return (
        <BaseContainer>
            <ScreenTitle value="Acessar minha conta" />
            <Input
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                label="E-mail"
                placeholder="seu@email.com"
                returnKeyType="next"
                textContentType="emailAddress"
                type="email"
                value={email}
                onChangeText={setEmail}
                showValidationErrors={showValidationErrors}
            />
            <Input
                autoComplete="current-password"
                label="Senha"
                placeholder="Digite sua senha"
                returnKeyType="done"
                textContentType="password"
                type="password"
                value={password}
                onChangeText={setPassword}
                showValidationErrors={showValidationErrors}
            />
            <View style={{ gap: spacing.sm }}>
                <PrimaryButton
                    disabled={isLoginDisabled}
                    title="Entrar"
                    onPress={handleLogin}
                />
                <SecondaryButton
                    title="Registrar"
                    onPress={() => {
                        navigation.navigate('RegisterScreen');
                    }}
                />
            </View>
            <AppAlert
                message={alert?.message ?? ''}
                onClose={closeAlert}
                title={alert?.title ?? ''}
                visible={Boolean(alert)}
            />
        </BaseContainer>
    );
}
