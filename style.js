import { Button, StyleSheet } from 'react-native';
export default StyleSheet.create({
    header: {
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 33,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },

    image: {
        width: 100,
        height: 100,
        alignSelf: 'center',
        marginBottom: 20,
    },

    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 15,
        borderRadius: 5,
        paddingHorizontal: 10,
        backgroundColor: '#ffffffff',
        borderColor: '#000000ff',
    },

    buttonContainer: {
        backgroundColor: '#2600ffff',
        padding: 10,
        alignItems: 'center',
        marginBottom: 10,
    },

    container1: {
        marginBottom: 10,
        backgroundColor: '#ffffffff',
        padding: 10,
        borderRadius: 5,
    },

    text1: {
        fontSize: 16,
        marginBottom: 5,
        fontWeight: '500',
    }
});