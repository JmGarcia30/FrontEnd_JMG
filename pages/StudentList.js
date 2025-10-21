import { View, Text, Button, ActivityIndicator, FlatList } from 'react-native';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react/cjs/react.development';
import styles from '../style';

export default function UserListPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("http://192.168.30.109:8000/api/student/list/")
            .then((res) => {
                setUsers(res.data);
                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setLoading(false);
            })
    }, []);

    if (loading) {
        return (
            <View>
                <ActivityIndicator size="large" color="#2b17a5" />
                <Text>Loading Users...</Text>
            </View>
        );
    }

    return (
        <View>
            <View style={styles.header}>
                <Text style={styles.title}>Student List Page</Text>
            </View>
            
            <FlatList
                data={users}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.container1}>
                        <Text style={styles.text1}>Student ID: {item.student_id}</Text>
                        <Text style={styles.text1}>Name: {item.full_name}</Text>
                        <Text style={styles.text1}>Course: {item.course}</Text>
                        <Text style={styles.text1}>Year Level: {item.year_level}</Text>
                    </View>
                )}
            />
        </View>
    );
}