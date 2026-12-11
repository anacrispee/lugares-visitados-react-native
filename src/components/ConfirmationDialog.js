import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { radius } from '../theme/radius';
import { spacing } from '../theme/spacing';
import useTheme from '../theme/useTheme';

export default function ConfirmationDialog({
    cancelLabel = 'Cancelar',
    confirmLabel = 'Confirmar',
    confirmDisabled = false,
    destructive = false,
    message,
    onCancel,
    onConfirm,
    title,
    visible,
}) {
    const { theme } = useTheme();

    return (
        <Modal
            animationType="fade"
            onRequestClose={onCancel}
            transparent
            visible={visible}
        >
            <View style={styles.backdrop}>
                <View
                    accessibilityViewIsModal
                    style={[
                        styles.dialog,
                        { backgroundColor: theme.colors.surface },
                    ]}
                >
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        {title}
                    </Text>
                    <Text style={[styles.message, { color: theme.colors.muted }]}>
                        {message}
                    </Text>
                    <View style={styles.actions}>
                        <Pressable
                            accessibilityRole="button"
                            accessibilityState={{ disabled: confirmDisabled }}
                            disabled={confirmDisabled}
                            onPress={onConfirm}
                            style={({ pressed }) => [
                                styles.confirmButton,
                                {
                                    backgroundColor: destructive
                                        ? theme.colors.error
                                        : theme.colors.primary,
                                    opacity: confirmDisabled ? 0.6 : pressed ? 0.8 : 1,
                                },
                            ]}
                        >
                            <Text
                                style={[
                                    styles.confirmLabel,
                                    { color: theme.colors.surface },
                                ]}
                            >
                                {confirmLabel}
                            </Text>
                        </Pressable>
                        <Pressable
                            accessibilityRole="button"
                            onPress={onCancel}
                            style={styles.cancelButton}
                        >
                            <Text
                                style={[
                                    styles.cancelLabel,
                                    { color: theme.colors.primary },
                                ]}
                            >
                                {cancelLabel}
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        alignItems: 'center',
        backgroundColor: 'rgba(43, 33, 28, 0.35)',
        flex: 1,
        justifyContent: 'center',
        padding: spacing.lg,
    },
    dialog: {
        borderRadius: radius.xl,
        elevation: 8,
        maxWidth: 360,
        padding: spacing.lg,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        width: '100%',
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: spacing.md,
    },
    message: {
        fontSize: 14,
        lineHeight: 20,
        marginBottom: spacing.md,
    },
    actions: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    confirmButton: {
        alignItems: 'center',
        borderRadius: radius.pill,
        height: 48,
        justifyContent: 'center',
        width: '48%',
    },
    confirmLabel: {
        fontSize: 14,
        fontWeight: '700',
    },
    cancelButton: {
        alignItems: 'center',
        height: 48,
        justifyContent: 'center',
        width: '48%',
    },
    cancelLabel: {
        fontSize: 14,
        fontWeight: '600',
    },
});
