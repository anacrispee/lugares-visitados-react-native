import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { radius } from '../theme/radius';
import { spacing } from '../theme/spacing';
import useTheme from '../theme/useTheme';

export default function Input({ label, onBlur, onFocus, style, ...textInputProps }) {
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={styles.container}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
                {label}
            </Text>
            <TextInput
                {...textInputProps}
                accessibilityLabel={textInputProps.accessibilityLabel ?? label}
                onBlur={(event) => {
                    setIsFocused(false);
                    onBlur?.(event);
                }}
                onFocus={(event) => {
                    setIsFocused(true);
                    onFocus?.(event);
                }}
                placeholderTextColor={theme.colors.muted}
                style={[
                    styles.input,
                    {
                        backgroundColor: theme.colors.surface,
                        borderColor: isFocused
                            ? theme.colors.primary
                            : theme.colors.outline,
                        color: theme.colors.text,
                    },
                    style,
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: spacing.sm,
    },
    input: {
        borderRadius: radius.md,
        borderWidth: 1,
        fontSize: 16,
        minHeight: 48,
        paddingHorizontal: spacing.sm + spacing.xs,
        paddingVertical: 10,
    },
});
