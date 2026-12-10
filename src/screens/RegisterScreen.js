import { useState } from 'react';
import { View } from 'react-native';
import BaseContainer from '../components/BaseContainer';
import Input from '../components/Input';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import ScreenTitle from '../components/ScreenTitle';
import { spacing } from '../theme/spacing';

export default function RegisterScreen({ navigation }) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    return (
        <BaseContainer>
            <ScreenTitle value="Criar nova conta" />
            <Input
                autoCapitalize="none"
                autoComplete="nome"
                keyboardType="name"
                label="Nome"
                placeholder="Seu nome"
                returnKeyType="next"
                textContentType="name"
                value={name}
                onChangeText={setName}
            />
            <Input
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                label="E-mail"
                placeholder="seu@email.com"
                returnKeyType="next"
                textContentType="emailAddress"
                value={email}
                onChangeText={setEmail}
            />
            <Input
                autoComplete="current-password"
                label="Senha"
                placeholder="Digite sua senha"
                returnKeyType="done"
                secureTextEntry
                textContentType="password"
                value={password}
                onChangeText={setPassword}
            />
            <View style={{ gap: spacing.sm }}>
                <PrimaryButton
                    title="Registrar"
                    onPress={() => {
                        // Aqui você pode adicionar a lógica de autenticação
                    }}
                />
                <SecondaryButton
                    title="Cancelar"
                    onPress={() => {
                        navigation.goBack();
                    }}
                />
            </View>
        </BaseContainer>
    );
}
