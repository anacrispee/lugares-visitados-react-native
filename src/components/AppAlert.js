import { Modal, StyleSheet, Text, View } from 'react-native';
import { radius } from '../theme/radius';
import { spacing } from '../theme/spacing';
import useTheme from '../theme/useTheme';
import PrimaryButton from './PrimaryButton';

export default function AppAlert({
    visible,
    title,
    message,
    buttonLabel = 'OK',
    onClose,
}) {
    const { theme } = useTheme();

    return (
        <Modal
            animationType="fade"
            onRequestClose={onClose}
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
                    <PrimaryButton title={buttonLabel} onPress={onClose} />
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        alignItems: 'center',
        backgroundColor: 'rgba(43, 33, 28, 0.45)',
        flex: 1,
        justifyContent: 'center',
        padding: spacing.lg,
    },
    dialog: {
        borderRadius: radius.lg,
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
        marginBottom: spacing.sm,
    },
    message: {
        fontSize: 16,
        lineHeight: 22,
        marginBottom: spacing.lg,
    },
});
