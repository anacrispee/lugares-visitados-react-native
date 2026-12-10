import { Pressable, StyleSheet, Text } from 'react-native';
import { radius } from '../theme/radius';
import useTheme from '../theme/useTheme';

export default function SecondaryButton({
    title,
    onPress,
    disabled = false,
    style,
}) {
    const { theme } = useTheme();

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled }}
            disabled={disabled}
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                pressed && !disabled && styles.pressed,
                disabled && styles.disabled,
                style,
            ]}
        >
            <Text style={[styles.title, { color: theme.colors.primary }]}>
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        borderRadius: radius.pill,
        height: 49,
        justifyContent: 'center',
        paddingHorizontal: 14,
        width: '100%',
    },
    pressed: {
        opacity: 0.6,
    },
    disabled: {
        opacity: 0.5,
    },
    title: {
        fontSize: 12,
        fontWeight: '500',
    },
});
