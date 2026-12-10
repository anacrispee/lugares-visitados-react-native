import { useState } from 'react';
import { View } from 'react-native';
import BaseContainer from '../components/BaseContainer';
import Input from '../components/Input';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import ScreenTitle from '../components/ScreenTitle';
import { spacing } from '../theme/spacing';

import { useUser } from '../contexts/UserContext';

export default function LoginScreen({ navigation }) {

    const { setIsLoggedIn } = useUser();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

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
            />
            <View style={{ gap: spacing.sm }}>
                <PrimaryButton
                    title="Entrar"
                    onPress={() => {
                        //todo
                    }}
                />
                <SecondaryButton
                    title="Registrar"
                    onPress={() => {
                        navigation.navigate('RegisterScreen');
                    }}
                />
            </View>
        </BaseContainer>
    );
}
