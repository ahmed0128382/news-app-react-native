// React Native uses View + Text + StyleSheet
// NOT div, p, h1 like web React

import { View, Text, TouchableOpacity, StyleSheet } from "react-native"

const ErrorView = ({ message, onRetry }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>⚠️</Text>
            <Text style={styles.title}>Something went wrong</Text>
            <Text style={styles.message}>{message}</Text>
            <TouchableOpacity style={styles.button} onPress={onRetry}>
                <Text style={styles.buttonText}>Retry</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
        gap: 16
    },
    icon: { fontSize: 60 },
    title: { fontSize: 18, fontWeight: "bold" },
    message: {
        color: "#666",
        textAlign: "center",
        fontSize: 14
    },
    button: {
        backgroundColor: "#1a73e8",
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8
    },
    buttonText: {
        color: "white",
        fontWeight: "600",
        fontSize: 16
    }
})

export default ErrorView