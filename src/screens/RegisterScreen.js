import { useState } from 'react';
import { View } from 'react-native';
import BaseContainer from '../components/BaseContainer';
import Input, { getValidationError } from '../components/Input';
import AppAlert from '../components/AppAlert';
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
    const [alert, setAlert] = useState(null);
    const isRegisterDisabled =
        !name.trim() ||
        !email.trim() ||
        !password.trim() ||
        Boolean(getValidationError('name', name)) ||
        Boolean(getValidationError('email', email));

    const handleRegister = () => {
        setShowValidationErrors(true);
        if (isRegisterDisabled) {
            return;
        }

        register({
            name: name,
            email: email,
            password: password
        }).then( res => {
            if (res) {
                setAlert({
                    title: 'Sucesso',
                    message: 'Conta criada com sucesso!',
                    onClose: () => navigation.goBack(),
                });
            } else {
                setAlert({
                    title: 'Erro',
                    message: 'Não foi possível criar a conta. Tente novamente.',
                });
            }
        });
    }

    const closeAlert = () => {
        const onClose = alert?.onClose;
        setAlert(null);
        onClose?.();
    };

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
                    disabled={isRegisterDisabled}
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
            <AppAlert
                buttonLabel="OK"
                message={alert?.message ?? ''}
                onClose={closeAlert}
                title={alert?.title ?? ''}
                visible={Boolean(alert)}
            />
        </BaseContainer>
    );
}
