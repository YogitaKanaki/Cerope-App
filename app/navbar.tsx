import { View, Image, TouchableOpacity, Text, ScrollView } from "react-native";
import Svg, { Path, Rect, Defs, LinearGradient, Stop } from "react-native-svg";
export default function Navbar() {
  return (
    <View
      style={{
        width: "100%",
        height: 72,
        backgroundColor: "#F8F2FA",
        borderTopLeftRadius: 26,
        borderTopRightRadius: 26,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        justifyContent: "space-between",
        shadowColor: "#7D7E85",
        shadowOpacity: 0.24,
        shadowOffset: { width: 0, height: -0.5 },
        shadowRadius: 11,
        elevation: 5,
      }}
    >

      <TouchableOpacity>
        <View style={{ width: 24, height: 18, justifyContent: "space-between" }}>
          <View style={{ height: 2, backgroundColor: "black" }} />
          <View style={{ height: 2, backgroundColor: "black" }} />
          <View style={{ height: 2, backgroundColor: "black" }} />
        </View>
      </TouchableOpacity>


      <View style={{ flexDirection: "row", alignItems: "center" }}>

        <Svg
          width={18}
          height={18}
          style={{
            transform: [{ rotate: "-44deg" }],
            marginRight: -4,
            marginTop: -4,
          }}
          viewBox="0 0 16 16"
        >
          <Defs>
            <LinearGradient id="starGrad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor="#AFA2ED" />
              <Stop offset="1" stopColor="#F8EFF9" />
            </LinearGradient>
          </Defs>
          <Rect
            width="16"
            height="16"
            fill="url(#starGrad)"
            stroke="#000"
            strokeWidth="0.5"
            rx="3"
          />
        </Svg>


        <Svg width={34} height={34} viewBox="0 0 24 24" style={{ marginRight: 12 }}>
          <Path
            d="M6 4 V20 M6 6 H14 L12 10 L14 14 H6"
            stroke="#000"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>


        <TouchableOpacity>
          <Image
            source={require("../assets/logo.png")}
            style={{
              width: 38,
              height: 38,
              borderRadius: 50,
              borderWidth: 2,
              borderColor: "#F4C7FF",
            }}
          />
        </TouchableOpacity>
      </View>
    </View>
  )
}