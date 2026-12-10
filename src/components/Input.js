import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { radius } from '../theme/radius';
import { spacing } from '../theme/spacing';
import useTheme from '../theme/useTheme';

export function getValidationError(type, value) {
    const text = String(value ?? '').trim();

    if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
        return 'Informe um e-mail válido.';
    }

    if (
        type === 'name' &&
        text.split(/\s+/).filter(Boolean).length < 2
    ) {
        return 'Informe nome e sobrenome.';
    }

    return null;
}

export default function Input({
    label,
    type = 'text',
    showValidationErrors = false,
    onBlur,
    onFocus,
    onChangeText,
    style,
    value,
    autoCapitalize,
    autoComplete,
    keyboardType,
    secureTextEntry,
    ...textInputProps
}) {
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    const [hasBlurred, setHasBlurred] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [uncontrolledValue, setUncontrolledValue] = useState('');
    const currentValue = value ?? uncontrolledValue;
    const isPassword = type === 'password';
    const validationError =
        hasBlurred || showValidationErrors
            ? getValidationError(type, currentValue)
            : null;

    const handleChangeText = (text) => {
        if (value === undefined) setUncontrolledValue(text);
        onChangeText?.(text);
    };

    return (
        <View style={styles.container}>
            <View
                style={[
                    styles.field,
                    {
                        backgroundColor: theme.colors.surface,
                        borderColor: validationError
                            ? theme.colors.error
                            : isFocused
                              ? theme.colors.primary
                              : theme.colors.outline,
                        borderWidth: validationError ? 2 : 1,
                    },
                ]}
            >
                <Text
                    style={[
                        styles.label,
                        {
                            color: validationError
                                ? theme.colors.error
                                : theme.colors.text,
                        },
                    ]}
                >
                    {label}
                </Text>
                <View style={styles.inputRow}>
                    <TextInput
                        {...textInputProps}
                        accessibilityHint={
                            validationError ?? textInputProps.accessibilityHint
                        }
                        accessibilityLabel={
                            textInputProps.accessibilityLabel ?? label
                        }
                        autoCapitalize={
                            autoCapitalize ??
                            (type === 'email' || isPassword
                                ? 'none'
                                : type === 'name'
                                  ? 'words'
                                  : undefined)
                        }
                        autoComplete={
                            autoComplete ??
                            {
                                email: 'email',
                                password: 'current-password',
                                name: 'name',
                            }[type]
                        }
                        keyboardType={
                            keyboardType ??
                            (type === 'email' ? 'email-address' : undefined)
                        }
                        onBlur={(event) => {
                            setIsFocused(false);
                            setHasBlurred(true);
                            onBlur?.(event);
                        }}
                        onChangeText={handleChangeText}
                        onFocus={(event) => {
                            setIsFocused(true);
                            onFocus?.(event);
                        }}
                        placeholderTextColor={theme.colors.muted}
                        secureTextEntry={
                            isPassword ? !isPasswordVisible : secureTextEntry
                        }
                        style={[
                            styles.input,
                            { color: theme.colors.text },
                            style,
                        ]}
                        value={currentValue}
                    />
                    {isPassword ? (
                        <Pressable
                            accessibilityLabel={
                                isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'
                            }
                            accessibilityRole="button"
                            hitSlop={8}
                            onPress={() =>
                                setIsPasswordVisible((visible) => !visible)
                            }
                            style={styles.visibilityButton}
                        >
                            <View
                                style={[
                                    styles.eye,
                                    { borderColor: theme.colors.muted },
                                ]}
                            >
                                <View
                                    style={[
                                        styles.eyePupil,
                                        { backgroundColor: theme.colors.muted },
                                    ]}
                                />
                                {!isPasswordVisible ? (
                                    <View
                                        style={[
                                            styles.eyeSlash,
                                            { backgroundColor: theme.colors.muted },
                                        ]}
                                    />
                                ) : null}
                            </View>
                        </Pressable>
                    ) : null}
                </View>
            </View>
            {validationError ? (
                <Text style={[styles.error, { color: theme.colors.error }]}>
                    {validationError}
                </Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    field: {
        borderRadius: radius.md,
        justifyContent: 'center',
        minHeight: 84,
        paddingHorizontal: 14,
        paddingVertical: spacing.sm,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 18,
        marginBottom: spacing.xs,
    },
    inputRow: {
        alignItems: 'center',
        flexDirection: 'row',
        minHeight: 24,
    },
    input: {
        flex: 1,
        fontSize: 18,
        minHeight: 24,
        padding: 0,
    },
    visibilityButton: {
        alignItems: 'center',
        height: 44,
        justifyContent: 'center',
        marginLeft: spacing.sm,
        width: 44,
    },
    eye: {
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1.5,
        height: 14,
        justifyContent: 'center',
        width: 20,
    },
    eyePupil: {
        borderRadius: radius.pill,
        height: 5,
        width: 5,
    },
    eyeSlash: {
        height: 1.5,
        position: 'absolute',
        transform: [{ rotate: '45deg' }],
        width: 22,
    },
    error: {
        fontSize: 14,
        marginTop: spacing.xs,
    },
});
