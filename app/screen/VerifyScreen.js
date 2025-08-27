import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import firebase, { auth } from '../../firebaseConfig'; // 👈 make sure you import firebase


export default function VerifyScreen() {
  const [code, setCode] = useState(['','', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(5);
  const router = useRouter();
  const { verificationId } = useLocalSearchParams();


  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (text, index) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);
  };

  const handleVerify = async () => {
  const otp = code.join('');
  if (otp.length < 6) {
    Alert.alert("Enter full 6-digit code");
    return;
  }

  try {
    const credential = firebase.auth.PhoneAuthProvider.credential(
      verificationId,
      otp
    );
    await auth.signInWithCredential(credential);
    router.push("/screen/NameInputScreen");
  } catch (err) {
    Alert.alert("Invalid OTP", err.message);
  }
};


  const handleResend = () => {
    setResendTimer(5);
    console.log('Resend code...');
  };

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/images/group_480.png')} style={styles.logo} />

      <Text style={styles.title}>Verify your number</Text>
      <Text style={styles.subtitle}>We've sent a code to your phone</Text>

      <View style={styles.otpContainer}>
        {code.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.otpInput}
            keyboardType="numeric"
            maxLength={1}
            onChangeText={(text) => handleChange(text, index)}
            value={digit}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
        <Text style={styles.verifyText}>Verify</Text>
      </TouchableOpacity>

      <View style={styles.resendContainer}>
        <Text style={styles.resendText}>Didn't receive code? </Text>
        {resendTimer === 0 ? (
          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.resendLink}>Resend</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.timerText}>
            You can request a new code in {resendTimer} seconds
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#32C8A7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 40,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#000',
    marginBottom: 30,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 30,
  },
  otpInput: {
    backgroundColor: '#fff',
    width: 50,
    height: 50,
    borderRadius: 10,
    fontSize: 20,
    textAlign: 'center',
  },
  verifyButton: {
    backgroundColor: '#2D2D2D',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginBottom: 20,
  },
  verifyText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    color: '#000',
    fontSize: 14,
  },
  resendLink: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  timerText: {
    color: '#000',
    fontSize: 14,
    marginTop: 4,
  },
});
