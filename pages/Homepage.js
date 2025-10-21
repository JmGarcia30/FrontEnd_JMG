import React from "react";
import {View, Text, Button, Image, Alert} from 'react-native';
import styles from "../style";


export default function Homepage({navigation}) {
    return (
        <View style={styles.container}>
            <Image
                style={styles.image}
                source={{uri: 'https://admissions.ua.edu.ph/wp-content/uploads/2017/09/logo.png'}}
            />

            <Text style={styles.title}>Student Dashboard</Text>

            <Button
                style={styles.buttonContainer}
                title="Go to Students List"
                onPress={() => navigation.navigate('StudentList')}
            />

            <Button
                style={styles.buttonContainer}
                title="Register Student"
                onPress={() => navigation.navigate('AddStudent')}
                alertTitle="Student Registered Successfully"
            />
            
        </View>
    );
}