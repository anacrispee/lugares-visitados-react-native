import { View, StyleSheet } from 'react-native';

export default function BaseContainer({ children }) {
    return (
        <View style={styles.container}>
            {children}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FBF6EE',
        alignItems: 'center',
        justifyContent: 'center',
    },
});