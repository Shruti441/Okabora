import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function ProfileDetailsScreen() {
    const router = useRouter();
    const [selectedGender, setSelectedGender] = useState('');
    const [customGender, setCustomGender] = useState('');
    const [dob, setDob] = useState({ day: '', month: '', year: '' });
    const [location, setLocation] = useState('');


    return (
        <View style={styles.container}>
            <Text style={styles.title}>A little about you so we match better</Text>

            <Text style={styles.label}>Date of Birth</Text>
            <View style={styles.dobContainer}>
                <TextInput
                    placeholder="DD"
                    style={styles.dobInput}
                    keyboardType="numeric"
                    maxLength={2}
                    value={dob.day}
                    onChangeText={(text) => setDob({ ...dob, day: text })}
                />
                <TextInput
                    placeholder="MM"
                    style={styles.dobInput}
                    keyboardType="numeric"
                    maxLength={2}
                    value={dob.month}
                    onChangeText={(text) => setDob({ ...dob, month: text })}
                />
                <TextInput
                    placeholder="YYYY"
                    style={styles.dobInput}
                    keyboardType="numeric"
                    maxLength={4}
                    value={dob.year}
                    onChangeText={(text) => setDob({ ...dob, year: text })}
                />

            </View>

            <Text style={styles.label}>Gender</Text>
            <View style={styles.genderContainer}>
                {['Male', 'Female', 'Other'].map(gender => (
                    <TouchableOpacity
                        key={gender}
                        style={[
                            styles.genderButton,
                            selectedGender === gender && styles.genderButtonSelected
                        ]}
                        onPress={() => setSelectedGender(gender)}
                    >
                        <Text style={{ color: selectedGender === gender ? '#fff' : '#000' }}>{gender}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {selectedGender === 'Other' && (
                <TextInput
                    placeholder="Write Here"
                    value={customGender}
                    onChangeText={setCustomGender}
                    style={styles.input}
                />
            )}


            <Text style={styles.label}>Location (City, Country)</Text>
            <TextInput
                placeholder="City, Country"
                style={styles.input}
                value={location}
                onChangeText={setLocation}
            />


            <TouchableOpacity>
                <Text style={styles.locationText}>🔘 Use current location</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.continueButton}
                onPress={() => {
                    // @ts-ignore
                    router.push('/screen/ConnectionPreferencesScreen');
                }}
            >
                <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>Who are you open to connecting with?</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#32C8A7', padding: 20 },
    title: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
    label: { fontWeight: '600', marginBottom: 8 },
    dobContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
    dobInput: {
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 8,
        width: '30%',
        textAlign: 'center',
    },
    genderContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
    genderButton: {
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 8,
        minWidth: 80,
        alignItems: 'center',
    },
    genderButtonSelected: {
        backgroundColor: '#2D2D2D',
    },
    input: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
    },
    locationText: { marginBottom: 24, color: '#000' },
    continueButton: {
        backgroundColor: '#2D2D2D',
        padding: 15,
        alignItems: 'center',
        borderRadius: 8,
        marginBottom: 10,
    },
    continueText: { color: '#fff', fontWeight: '600' },
    footerText: { textAlign: 'center', marginTop: 20, color: '#000' },
});
