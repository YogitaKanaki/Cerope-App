import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { EyeOpen, EyeClosed } from "./icons";
export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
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

    setErrors(newErrors);
    return valid;
  };


  const handleLogin = () => {
    if (validate()) {
      let loginErrors: any = {};
      if (email !== "dummy@gmail.com") {
        loginErrors.email = "Invalid email";
      }
      if (password !== "passwd123") {
        loginErrors.password = "Invalid password";
      }
      if (Object.keys(loginErrors).length === 0) {
        setLoading(true);
        setTimeout(() => {
          router.replace("/home");
          setLoading(false);
        }, 500);
      } else {
        setErrors(loginErrors);
      }
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "white", position: "relative" }}>

      <Image
        source={require("../assets/image2.png")}
        style={{ position: "absolute", top: 260, width: "100%", height: 550, opacity: 0.05 }}
        resizeMode="cover"
      />

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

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
            style={{ width: 95, height: 95 }}
            resizeMode="contain"
          />
          <Text style={{ fontSize: 28, fontWeight: "600", marginTop: 6 }}>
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

            <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
              <Text style={{ fontSize: 12, color: "#444" }}>English(UK)</Text>
              <Text style={{ marginLeft: 4 }}>▼</Text>
            </View>


            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                textAlign: "center",
                marginTop: 10,
              }}
            >
              Welcome Back To Cerope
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
              <Text style={{ color: "#374151", fontSize: 13 }}>
                Email address or mobile number
              </Text>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: errors.email ? "#EF4444" : "#ccc",
                  padding: 12,
                  borderRadius: 10,
                  marginTop: 4,
                }}
              >
                <TextInput
                  placeholder="Email address or mobile number"
                  placeholderTextColor="#C6C6C6"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (errors.email) setErrors({ ...errors, email: "" });
                  }}
                />
              </View>
              {errors.email ? (
                <Text style={{ color: "#EF4444", fontSize: 12, marginTop: 4 }}>
                  {errors.email}
                </Text>
              ) : null}
            </View>


            <View style={{ marginTop: 15 }}>
              <Text style={{ color: "#374151", fontSize: 13 }}>Password</Text>

              <View
                style={{
                  borderWidth: 1,
                  borderColor: errors.password ? "#EF4444" : "#ccc",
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
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) setErrors({ ...errors, password: "" });
                  }}
                  style={{ flex: 1, paddingVertical: 8 }}
                />

                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOpen /> : <EyeClosed />}
                </TouchableOpacity>
              </View>
              {errors.password ? (
                <Text style={{ color: "#EF4444", fontSize: 12, marginTop: 4 }}>
                  {errors.password}
                </Text>
              ) : null}
            </View>


            <View
              style={{
                flexDirection: "row",
                marginTop: 12,
                alignItems: "center",
              }}
            >
              <TouchableOpacity
                onPress={() => setRememberMe(!rememberMe)}
                style={{
                  width: 18,
                  height: 18,
                  borderWidth: 1,
                  borderColor: "#444",
                  borderRadius: 4,
                  marginRight: 8,
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: rememberMe ? "#000" : "transparent",
                }}
              >
                {rememberMe && (
                  <Ionicons name="checkmark" size={14} color="white" />
                )}
              </TouchableOpacity>

              <Text style={{ fontSize: 12, color: "#444" }}>Remember me</Text>

              <Text
                style={{
                  marginLeft: "auto",
                  fontSize: 12,
                  color: "#3B82F6",
                }}
              >
                Forgot Password?
              </Text>
            </View>


            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              style={{
                backgroundColor: loading ? "#666" : "black",
                paddingVertical: 14,
                borderRadius: 30,
                marginTop: 20,
              }}
            >
              <Text
                style={{
                  color: "white",
                  fontSize: 16,
                  fontWeight: "600",
                  textAlign: "center",
                }}
              >
                {loading ? "Logging in..." : "Login"}
              </Text>
            </TouchableOpacity>


            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginVertical: 18,
              }}
            >
              <View style={{ flex: 1, height: 1, backgroundColor: "#ddd" }} />
              <Text style={{ marginHorizontal: 10, color: "#666" }}>OR</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: "#ddd" }} />
            </View>


            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                paddingVertical: 12,
                borderRadius: 10,
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ marginRight: 10, fontWeight: "bold" }}>G</Text>
              <Text style={{ fontSize: 14, fontWeight: "500" }}>Google</Text>
            </TouchableOpacity>


            <Text
              style={{ textAlign: "center", marginTop: 20, color: "#666" }}
            >
              Don’t have an account?{" "}
              <Link
                href="/register"
                style={{ color: "#3B82F6", fontWeight: "600" }}
              >
                Sign up
              </Link>
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
