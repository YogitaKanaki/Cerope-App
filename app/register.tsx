import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link, router } from "expo-router";
import { useState } from "react";
import { EyeOpen, EyeClosed } from "./icons";

export default function Register() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [showPassword1, setShowPassword1] = useState(false);

  const [email, setEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    agree: "",
  });

  const validate = () => {
    let valid = true;
    let newErrors: any = {};


    const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com|hotmail\.com)$/;
    if (!email.trim()) {
      newErrors.email = "Email is required!";
      valid = false;
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Enter a valid email address!";
      valid = false;
    }


    if (!password.trim()) {
      newErrors.password = "Password is required!";
      valid = false;
    }
    else if (password.length < 6) {
      newErrors.password = "Password must be more than 6 chars!";
      valid = false;
    }


    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Check Again!";
      valid = false;
    }


    if (!agree) {
      newErrors.agree = "You must agree to continue!";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const onSubmit = () => {
    if (validate()) {
      setLoading(true);
      setTimeout(() => {
        router.push('/login');
        setLoading(false);
      }, 500);
    }
  };

  return (

    <View style={{ flex: 1, backgroundColor: "white" }}>


      <Image
        source={require("../assets/image2.png")}
        style={{
          position: "absolute",
          top: 270,
          width: "100%",
          height: 550,
          opacity: 0.08,
        }}
        resizeMode="cover"
      />

      <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>


        <LinearGradient
          colors={["#FD90D1", "#78ACF9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            height: 300,
            width: "100%",
            borderBottomLeftRadius: 40,
            borderBottomRightRadius: 40,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Image
            source={require("../assets/image.png")}
            style={{ width: 85, height: 85 }}
            resizeMode="contain"
          />
          <Text style={{ fontSize: 26, fontWeight: "600", marginTop: 6 }}>
            Cerope
          </Text>
        </LinearGradient>


        <View style={{ width: "100%", paddingHorizontal: 20, marginTop: -60 }}>
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 20,
              padding: 20,
              borderWidth: 1,
              borderColor: "#d1d1d1",
              shadowColor: "#000",
              shadowOpacity: 0.1,
              shadowRadius: 10,
              elevation: 5,
            }}
          >

            <Text style={{ fontSize: 22, fontWeight: "700", textAlign: "center" }}>
              Create Your Account!
            </Text>

            <Text
              style={{
                color: "#6B7280",
                fontSize: 13,
                textAlign: "center",
                marginTop: 4,
              }}
            >
              Your personalized fashion journey awaits.
            </Text>


            <View style={{ marginTop: 20 }}>
              <Text style={{ color: "#374151", fontSize: 13 }}>Email Address</Text>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: "#d1d1d1",
                  padding: 10,
                  borderRadius: 10,
                  marginTop: 4,
                }}
              >
                <TextInput placeholder="Email Address"
                  value={email}
                  onChangeText={setEmail}
                  placeholderTextColor="#C6C6C6" />
              </View>
              {errors.email ? <Text style={{ color: "red" }}>{errors.email}</Text> : null}
            </View>


            <View style={{ marginTop: 15 }}>
              <Text style={{ color: "#374151", fontSize: 13 }}>Password</Text>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: "#ccc",
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 10,
                  marginTop: 4,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <TextInput
                  placeholder="Password"
                  placeholderTextColor="#C6C6C6"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  style={{ flex: 1, paddingVertical: 5 }}
                />


                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOpen /> : <EyeClosed />}
                </TouchableOpacity>
              </View>
              {errors.password ? (
                <Text style={{ color: "red" }}>{errors.password}</Text>
              ) : null}
            </View>


            <View style={{ marginTop: 15 }}>
              <Text style={{ color: "#374151", fontSize: 13 }}>Confirm Password</Text>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: "#ccc",
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 10,
                  marginTop: 4,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <TextInput
                  placeholder="Confirm Password"
                  secureTextEntry={!showPassword1}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  style={{ flex: 1, paddingVertical: 5 }}
                  placeholderTextColor="#C6C6C6"
                />


                <TouchableOpacity onPress={() => setShowPassword1(!showPassword1)}>
                  {showPassword1 ? <EyeOpen /> : <EyeClosed />}
                </TouchableOpacity>

              </View>
              {errors.confirmPassword ? (
                <Text style={{ color: "red" }}>{errors.confirmPassword}</Text>
              ) : null}
            </View>


            <View style={{ flexDirection: "row", marginTop: 20, alignItems: "center" }}>
              <TouchableOpacity
                onPress={() => setAgree(!agree)}
                style={{
                  width: 20,
                  height: 20,
                  borderWidth: 1,
                  borderColor: "#555",
                  borderRadius: 4,
                  marginRight: 10,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: agree ? "#555" : "transparent",
                }}
              >
                {agree && (
                  <Text style={{ color: "white", fontSize: 14 }}>✓</Text>
                )}
              </TouchableOpacity>


              <Text style={{ fontSize: 12, color: "#555", flex: 1 }}>
                I agree to Cerope’s Terms of Service & Privacy Policy.
              </Text>

            </View>
            {errors.agree ? <Text style={{ color: "red" }}>{errors.agree}</Text> : null}



            <TouchableOpacity
              style={{
                backgroundColor: loading ? "#666" : "black",
                paddingVertical: 14,
                borderRadius: 30,
                marginTop: 20,
              }}
              onPress={onSubmit}
              disabled={loading}
            >
              <Text
                style={{
                  color: "white",
                  fontSize: 16,
                  fontWeight: "600",
                  textAlign: "center",
                }}
              >
                {loading ? "Signing Up..." : "Sign Up"}
              </Text>
            </TouchableOpacity>


            <Text style={{ textAlign: "center", marginTop: 10, color: "#666" }}>
              Have an account?{" "}
              <Link href="/login" style={{ color: "#3B82F6", fontWeight: "600" }}>
                Login
              </Link>
            </Text>
          </View>
        </View>
      </ScrollView>


    </View>
  );
}
