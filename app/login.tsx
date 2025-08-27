import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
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

      <Text style={styles.title}>Login with Phone</Text>

      <TextInput
        style={styles.input}
        placeholder="Phone number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        autoComplete="tel"
      />

      <TouchableOpacity style={styles.button} onPress={sendOtp}>
        <Text style={styles.buttonText}>Send OTP</Text>
      </TouchableOpacity>

      {verificationId && (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter OTP"
            value={otp}
            onChangeText={setOtp}
            keyboardType="number-pad"
          />
          <TouchableOpacity style={styles.button} onPress={confirmOtp}>
            <Text style={styles.buttonText}>Verify</Text>
          </TouchableOpacity>
        </>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#333",
    padding: 15,
    alignItems: "center",
    borderRadius: 8,
    marginBottom: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
