import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform, Image, Linking
} from "react-native";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import firebase, { auth, firebaseConfig } from "../firebaseConfig";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const [phone, setPhone] = useState("");
  const [verificationId, setVerificationId] = useState<string | null>(null);
  const [otp, setOtp] = useState("");
  const recaptchaVerifier = useRef<FirebaseRecaptchaVerifierModal | null>(null);
  const router = useRouter();

  const sendOtp = async () => {
    if (!phone) {
      Alert.alert("Missing Phone Number", "Please enter your phone number.");
      return;
    }

    if (!recaptchaVerifier.current) {
      Alert.alert("reCAPTCHA Error", "reCAPTCHA not ready. Please try again.");
      return;
    }

    try {
      const provider = new firebase.auth.PhoneAuthProvider();
      const id = await provider.verifyPhoneNumber(`+91${phone}`, recaptchaVerifier.current);
      router.push({
        pathname: "/screen/VerifyScreen",
        params: { verificationId: id },
      });

    } catch (err: any) {
      Alert.alert("OTP Error", err.message);
    }
  };

  const confirmOtp = async () => {
    if (!verificationId) {
      Alert.alert("No OTP Requested", "Please request an OTP first.");
      return;
    }

    try {
      const credential = firebase.auth.PhoneAuthProvider.credential(
        verificationId,
        otp
      );
      await auth.signInWithCredential(credential);
      router.push("/screen/NameInputScreen");
    } catch (err: any) {
      Alert.alert("Invalid OTP", err.message);
    }
  };
  const handleWhatsAppContinue = async () => {
    const ownerPhoneNumber = '919410691888'; // replace with owner's full phone number (with country code)
    const message = "Hi, I'd like to continue registration with okaBoka.";

    const url = `https://wa.me/${ownerPhoneNumber}?text=${encodeURIComponent(message)}`;

    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
      router.push('/screen/NameInputScreen');
    } else {
      Alert.alert('Error', 'WhatsApp is not installed on your device');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={firebaseConfig}
        attemptInvisibleVerification={true}
      />

      <View style={styles.innerContainer}>
        <Text style={styles.heading}>Welcome to okaBoka</Text>
        <Text style={styles.subheading}>Connect with emotionally similar people</Text>

        <View style={styles.logoCircle}>
          <Image source={require('../assets/images/group_480.png')} style={styles.logo} resizeMode="contain" />
        </View>

        <Text style={styles.prompt}>Let's start with your number your world begins here.</Text>

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter phone number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          autoComplete="tel"
        />

        <Text style={styles.orText}>or</Text>

        <TouchableOpacity style={styles.whatsappButton} onPress={handleWhatsAppContinue}>
          <Text style={styles.whatsappText}>Continue With Whatsapp</Text>
        </TouchableOpacity>


        <TouchableOpacity style={styles.button} onPress={sendOtp}>
          <Text style={styles.buttonText}>Send Me The Code</Text>
        </TouchableOpacity>

        <Text style={styles.privacyText}>We'll never share your number</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#32C8A7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
  },

  innerContainer: {
    width: '100%',
    alignItems: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 14,
    color: '#000',
    marginBottom: 30,
    textAlign: 'center',
  },
  logoCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    color: '#32C8A7',
    fontSize: 16,
    fontWeight: 'bold',
  },
  prompt: {
    color: '#000',
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    alignSelf: 'flex-start',
    color: '#000',
    marginBottom: 6,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderColor: '#ccc',
    borderWidth: 1,
  },
  orText: {
    color: '#000',
    marginBottom: 12,
    fontWeight: 'bold',
  },
  whatsappButton: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
  },
  whatsappText: {
    color: '#000',
    fontWeight: '600',
  },
  button: {
    width: '100%',
    backgroundColor: '#2D2D2D',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  privacyText: {
    color: '#000',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
  },
});

