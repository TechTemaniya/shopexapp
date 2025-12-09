import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
    // add props here, e.g. navigation?: any
};

const RegisterationScreen: React.FC<Props> = () => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Registeration</Text>
                {/* TODO: add form fields, buttons, and handlers */}
            </View>
        </View>
    );

};

export default RegisterationScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        padding: 16,
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'center',
    },
});