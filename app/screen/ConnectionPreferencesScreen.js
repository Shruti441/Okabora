import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function ConnectionPreferencesScreen() {
    const router = useRouter();

    const [interestedIn, setInterestedIn] = useState('');
    const [relationshipStatus, setRelationshipStatus] = useState('');
    const [occupation, setOccupation] = useState('');

    const handleContinue = () => {
        // Send these values to backend or store them
        console.log({ interestedIn, relationshipStatus, occupation });
        // Navigate to the next screen
        router.push('/screen/DashboardScreen');// Update path as needed
    };

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Let us understand who you're looking for and where you're at.</Text>

            <Text style={styles.subheading}>Interested In <Text style={styles.light}>(Who’s energy do you connect with?)</Text></Text>
            <View style={styles.row}>
                {['Male', 'Female', 'Other'].map(option => (
                    <TouchableOpacity
                        key={option}
                        style={[styles.option, interestedIn === option && styles.selected]}
                        onPress={() => setInterestedIn(option)}
                    >
                        <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.subheading}>Relationship Status</Text>
            <View style={styles.row}>
                {['Single', 'In A Relationship', 'Prefer Not To Say'].map(option => (
                    <TouchableOpacity
                        key={option}
                        style={[styles.option, relationshipStatus === option && styles.selected]}
                        onPress={() => setRelationshipStatus(option)}
                    >
                        <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.subheading}>Are You</Text>
            <View style={styles.row}>
                {['Student', 'Employee', 'Freelancer', 'Other'].map(option => (
                    <TouchableOpacity
                        key={option}
                        style={[styles.option, occupation === option && styles.selected]}
                        onPress={() => setOccupation(option)}
                    >
                        <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                ))}
            </View>
            {/* Conditional Fields Based on Occupation */}
            {occupation === 'Student' && (
                <>
                    <Text style={styles.subheading}>What’s your School/college name?</Text>
                    <TextInput style={styles.input} placeholder="Enter school/college name" />

                    <Text style={styles.subheading}>Currently studying in?</Text>
                    <TextInput style={styles.input} placeholder="Enter your year/grade" />
                </>
            )}

            {occupation === 'Employee' && (
                <>
                    <Text style={styles.subheading}>Where do you work?</Text>
                    <TextInput style={styles.input} placeholder="Enter company name" />

                    <Text style={styles.subheading}>What’s your role there?</Text>
                    <TextInput style={styles.input} placeholder="Enter your job title/role" />
                </>
            )}

            {occupation === 'Freelancer' && (
                <>
                    <Text style={styles.subheading}>What kind of work do you do?</Text>
                    <TextInput style={styles.input} placeholder="Describe your freelance work" />
                </>
            )}

            {occupation === 'Other' && (
                <>
                    <Text style={styles.subheading}>What kind of work do you do?</Text>
                    <TextInput style={styles.input} placeholder="Describe what you do" />
                </>
            )}


            <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
                <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push('/screen/DashboardScreen')
}>
                <Text style={styles.skipText}>Skip For Now</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#32C8A7', padding: 20, justifyContent: 'center' },
    heading: { fontWeight: 'bold', fontSize: 18, marginBottom: 16, color: '#000' },
    subheading: { fontWeight: '600', marginBottom: 8, color: '#000' },
    light: { fontWeight: '400', fontSize: 12 },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
    option: {
        backgroundColor: '#fff',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
        marginRight: 10,
        marginBottom: 10,
    },
    input: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
    },
    selected: {
        backgroundColor: '#2D2D2D',
    },
    optionText: {
        color: '#000',
        fontWeight: '500',
    },
    continueBtn: {
        backgroundColor: '#2D2D2D',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 10,
    },
    continueText: {
        color: '#fff',
        fontWeight: '600',
    },
    skipText: {
        textAlign: 'center',
        color: '#000',
        textDecorationLine: 'underline',
    },
});
