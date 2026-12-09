import { Text, StyleSheet } from 'react-native';

export default function ScreenTitle({ value }) {
    return <Text style={styles.title}>{value}</Text>;
}

const styles = StyleSheet.create({
    title: {
        color: '#2B211C',
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 16,
        textAlign: 'left',
    },
});