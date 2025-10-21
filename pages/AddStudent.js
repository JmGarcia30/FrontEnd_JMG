import {View, Text, TextInput, Button} from 'react-native';
import React, {useState} from 'react';
import axios from 'axios';
import styles from '../style';

export default function AddStudent({navigation}) {
    const[formData, setFormData] = useState({
        student_id: '',
        full_name: '',
        course: '',
        year_level: '',
    });

    const handleChange = (field, value) => {
        setFormData({...formData, [field]: value});
    };

    const handleSubmit = async () => {
        try {
            const response = await axios.post(
                "http://192.168.30.109:8000/api/student/register/", formData
            );
            console.log(response.data);
        }catch (error){
            console.error(error.response?.data || error.message);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Register New Student</Text>
            <TextInput
                style={styles.input}
                placeholder="Student ID"
                value={formData.student_id}
                onChangeText={(value) => handleChange('student_id', value)}
            />
            <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={formData.full_name}
                onChangeText={(value) => handleChange('full_name', value)}
            />
            <TextInput
                style={styles.input}
                placeholder="Course"
                value={formData.course}
                onChangeText={(value) => handleChange('course', value)}
            />
            <TextInput
                style={styles.input}
                placeholder="Year Level"
                value={formData.year_level}
                onChangeText={(value) => handleChange('year_level', value)}
            />
            <Button
                title="Register"
                onPress={handleSubmit}
            />
        </View>
    );
}