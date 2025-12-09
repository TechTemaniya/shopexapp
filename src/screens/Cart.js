import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Cart = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Cart</Text>
            <Text style={styles.text}>Welcome to Cart</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    text: {
        fontSize: 16,
        color: '#333333',
    },
});

export default Cart;