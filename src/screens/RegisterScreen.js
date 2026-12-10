import { useState } from 'react';
import { Alert, Platform, View } from 'react-native';
import BaseContainer from '../components/BaseContainer';
import Input, { getValidationError } from '../components/Input';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import ScreenTitle from '../components/ScreenTitle';
import { spacing } from '../theme/spacing';

import { register } from '../service/auth.services';

export default function RegisterScreen({ navigation }) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [showValidationErrors, setShowValidationErrors] = useState(false);

    const showAlert = (title, message) => {
        if (Platform.OS === 'web') {
            globalThis.alert(`${title}\n\n${message}`);
            return;
        }

        Alert.alert(title, message, [
            {
                text: 'OK',
                onPress: () => {
                    navigation.goBack();
                }
            }
        ]);
    };

    const handleRegister = () => {
        setShowValidationErrors(true);
        if (getValidationError('name', name) || getValidationError('email', email)) {
            return;
        }

        register({
            name: name,
            email: email,
            password: password
        }).then( res => {
            if (res) {
                showAlert('Sucesso', 'Conta criada com sucesso!');
            } else {
                showAlert('Erro', 'Não foi possível criar a conta. Tente novamente.');
            }
        });
    }

    return (
        <BaseContainer>
            <ScreenTitle value="Criar nova conta" />
            <Input
                label="Nome"
                placeholder="Seu nome"
                returnKeyType="next"
                textContentType="name"
                type="name"
                value={name}
                onChangeText={setName}
                showValidationErrors={showValidationErrors}
            />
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
                autoComplete="new-password"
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
                    title="Registrar"
                    onPress={() => {
                        handleRegister();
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
