import { View, TextInput, Image, TouchableOpacity, Text, ScrollView } from "react-native";
import Svg, { Path, Rect, Defs, LinearGradient, Stop } from "react-native-svg";
import { LinearGradient as BgGradient } from "expo-linear-gradient";

import ProductRow from "./productRow";
import BottomNav from "./BottomNav";
import Navbar from "./navbar";

export default function Home() {
  return (
    <BgGradient
      colors={["#F7F3FF", "#FFF8FF", "#F3F0FF"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >

        <Navbar />


        <View style={{ marginTop: 10, width: "100%", paddingHorizontal: 20 }}>
          <View
            style={{
              height: 42,
              backgroundColor: "white",
              borderRadius: 20,
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 16,
              borderWidth: 1.5,
              borderColor: "#A5B4FC",
              shadowColor: "#7D7E85",
              shadowOpacity: 0.18,
              shadowRadius: 6,
              shadowOffset: { width: 0, height: 2 },
              elevation: 3,
            }}
          >
            <TextInput
              placeholder="Ask StyleBot"
              placeholderTextColor="#7D7D7D"
              style={{ flex: 1, fontSize: 14 }}
            />


            <Svg width="18" height="18" viewBox="0 0 24 24" style={{ marginRight: 14 }}>
              <Path
                d="M12 22 C6.5 22 2 17.5 2 12 C2 6.5 6.5 2 12 2 C17.5 2 22 6.5 22 12 C22 17.5 17.5 22 12 22 Z M12 6 L12 13 L17 13"
                stroke="#6B6B6B"
                strokeWidth="1.4"
                fill="none"
                strokeLinecap="round"
              />
            </Svg>


            <Svg width="20" height="20" viewBox="0 0 24 24">
              <Path
                d="M4 7 H8 L10 4 H14 L16 7 H20 V19 H4 Z M12 17 A4 4 0 1 0 12 9 A4 4 0 1 0 12 17 Z"
                fill="none"
                stroke="#6B6B6B"
                strokeWidth="1.4"
              />
            </Svg>
          </View>
        </View>


        <View
          style={{
            width: 382,
            height: 211,
            backgroundColor: "#FFFFFF",
            alignSelf: "center",
            marginTop: 20,
            borderRadius: 12,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.25,
            shadowRadius: 4,
            elevation: 6,
            overflow: "hidden",
          }}
        >
          <Image
            source={require("../assets/weekly-planner.jpg")}
            style={{ width: "100%", height: "100%", resizeMode: "cover" }}
          />
        </View>


        <View style={{ alignItems: "center", marginTop: 40 }}>

          <View
            style={{
              width: 228,
              height: 239,
              backgroundColor: "#A9ACEE",
              borderRadius: 16,
              alignSelf: "center",
              marginTop: 60,
              paddingTop: 15,
              alignItems: "center",
              shadowColor: "#000",
              shadowOpacity: 0.25,
              shadowOffset: { width: 0, height: 4 },
              shadowRadius: 4,
              elevation: 6,
              overflow: "visible",
            }}
          >
            <Text style={{ color: "white", fontSize: 20, fontWeight: "700" }}>
              Trend Of The Month
            </Text>
          </View>


          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              marginTop: -70,
              width: "100%",
            }}
          >

            <View
              style={{
                width: 110,
                height: 160,
                borderWidth: 2,
                backgroundColor: "white",
                borderColor: "#FFFFFF",
                borderRadius: 5,
                overflow: "hidden",
                elevation: 5,
                marginTop: -80,
                right: -20,
                shadowColor: "#000",
                shadowOpacity: 0.25,
                shadowOffset: { width: 0, height: 4 },
                shadowRadius: 4,

              }}
            >
              <View
                style={{
                  position: "absolute",
                  top: 0,
                  left: 2,
                  backgroundColor: "#8A5CFF",
                  paddingHorizontal: 6,
                  paddingVertical: 2,
                  borderRadius: 2,
                  zIndex: 10,
                  marginLeft: "auto"
                }}
              >
                <Text style={{ color: "white", fontSize: 5, fontWeight: "600" }}>
                  ₹1,199.00 | Chic
                </Text>
              </View>

              <Image
                source={require("../assets/left.png")}
                style={{ width: "100%", height: "100%" }}
              />
            </View>


            <View
              style={{
                width: 140,
                height: 200,
                backgroundColor: "white",
                borderColor: "#FFFFFF",
                borderWidth: 2,
                borderRadius: 5,
                overflow: "hidden",
                elevation: 8,
                marginHorizontal: 10,
                marginTop: -100,
                shadowColor: "#000",
                shadowOpacity: 0.25,
                shadowOffset: { width: 0, height: 4 },
                shadowRadius: 4,
              }}
            >
              <View
                style={{
                  position: "absolute",
                  top: 0,
                  left: 2,
                  backgroundColor: "#8A5CFF",
                  paddingHorizontal: 6,
                  paddingVertical: 2,
                  borderRadius: 2,
                  zIndex: 10,
                  marginLeft: "auto"
                }}
              >
                <Text style={{ color: "white", fontSize: 5, fontWeight: "600" }}>
                  ₹1,199.00 | Party
                </Text>
              </View>

              <Image
                source={require("../assets/middle.png")}
                style={{ width: "100%", height: "100%" }}
              />
            </View>


            <View
              style={{
                width: 110,
                height: 160,
                borderColor: "#FFFFFF",
                borderRadius: 5,
                borderWidth: 2,
                overflow: "hidden",
                elevation: 5,
                marginTop: -80,
                left: -10,
                shadowColor: "#000",
                shadowOpacity: 0.25,
                shadowOffset: { width: 0, height: 4 },
                shadowRadius: 4,
              }}
            >
              <View
                style={{
                  position: "absolute",
                  top: 0,
                  left: 2,
                  backgroundColor: "#8A5CFF",
                  paddingHorizontal: 6,
                  paddingVertical: 2,
                  borderRadius: 2,
                  zIndex: 10,
                  marginLeft: "auto"
                }}
              >
                <Text style={{ color: "white", fontSize: 5, fontWeight: "600" }}>
                  ₹1,199.00 | Casual
                </Text>
              </View>

              <Image
                source={require("../assets/right.png")}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
          </View>
        </View>


        <View style={{ marginTop: 40, paddingHorizontal: 20 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>

            <View
              style={{
                width: "48%",
                height: 130,
                borderRadius: 15,
                backgroundColor: "#fff",
                overflow: "hidden",
                padding: 12,
                shadowColor: "#000",
                shadowOpacity: 0.15,
                shadowOffset: { width: 0, height: 4 },
                shadowRadius: 6,
                elevation: 8,
              }}
            >
              <Svg height="130" width="200" style={{ position: "absolute", top: 0, left: 0 }}>
                <Defs>
                  <LinearGradient id="grad1" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor="#FDFCF7" />
                    <Stop offset="0.5" stopColor="#FFFFE8" />
                    <Stop offset="1" stopColor="#FFA7F6" stopOpacity="0.4" />
                  </LinearGradient>
                </Defs>
                <Rect width="200" height="130" fill="url(#grad1)" />
              </Svg>

              <Text style={{ fontSize: 19, fontWeight: "700", color: "black" }}>
                Body{"\n"}Shape{"\n"}Analysis
              </Text>

              <Svg width="22" height="22" viewBox="0 0 24 24" style={{ position: "absolute", bottom: 10, left: 10 }}>
                <Path
                  d="M4 7 H8 L10 4 H14 L16 7 H20 V19 H4 Z M12 17 A4 4 0 1 0 12 9 A4 4 0 1 0 12 17 Z"
                  fill="none"
                  stroke="#000"
                  strokeWidth="1.4"
                />
              </Svg>

              <Image
                source={require("../assets/body.png")}
                style={{
                  width: 90,
                  height: 120,
                  position: "absolute",
                  right: -10,
                  bottom: -3,
                  resizeMode: "contain",
                }}
              />
            </View>


            <View
              style={{
                width: "48%",
                height: 130,
                borderRadius: 15,
                backgroundColor: "#fff",
                overflow: "hidden",
                padding: 12,
                shadowColor: "#000",
                shadowOpacity: 0.15,
                shadowOffset: { width: 0, height: 4 },
                shadowRadius: 6,
                elevation: 8,
              }}
            >
              <Svg height="130" width="200" style={{ position: "absolute", top: 0, left: 0 }}>
                <Defs>
                  <LinearGradient id="grad2" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor="#FDFCF7" />
                    <Stop offset="0.5" stopColor="#FFFFE8" />
                    <Stop offset="1" stopColor="#FFA7F6" stopOpacity="0.4" />
                  </LinearGradient>
                </Defs>
                <Rect width="200" height="130" fill="url(#grad2)" />
              </Svg>

              <Text style={{ fontSize: 19, fontWeight: "700", color: "black" }}>
                Skin{"\n"}Color{"\n"}Analysis
              </Text>

              <Svg width="22" height="22" viewBox="0 0 24 24" style={{ position: "absolute", bottom: 10, left: 10 }}>
                <Path
                  d="M4 7 H8 L10 4 H14 L16 7 H20 V19 H4 Z M12 17 A4 4 0 1 0 12 9 A4 4 0 1 0 12 17 Z"
                  fill="none"
                  stroke="#000"
                  strokeWidth="1.4"
                />
              </Svg>

              <Image
                source={require("../assets/face.png")}
                style={{
                  width: 98,
                  height: 120,
                  position: "absolute",
                  right: -12,
                  bottom: -3,
                  resizeMode: "contain",
                }}
              />
            </View>
          </View>
        </View>


        <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
          <Text style={{ fontSize: 20, fontWeight: "700", color: "#6A5AE0", marginBottom: 10 }}>
            Outfits For You By AI:
          </Text>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
              paddingHorizontal: 10,
            }}
          >
            <View style={{ alignItems: "center" }}>
              <Text style={{ fontSize: 17, fontWeight: "600", color: "black" }}>
                Individual Pieces
              </Text>
              <View
                style={{
                  width: 120,
                  height: 2,
                  backgroundColor: "#6A5AE0",
                  marginTop: 4,
                  borderRadius: 10,
                }}
              />
            </View>

            <View style={{ alignItems: "center" }}>
              <Text style={{ fontSize: 17, fontWeight: "600", color: "black" }}>
                Complete Outfits
              </Text>
            </View>
          </View>
        </View>


        <View style={{ marginTop: 5, paddingHorizontal: 20 }}>
          <ProductRow />
        </View>
        <View style={{ marginTop: 5, paddingHorizontal: 20 }}>
          <ProductRow />
        </View>
        <View style={{ marginTop: 5, paddingHorizontal: 20 }}>
          <ProductRow />
        </View>

      </ScrollView>


      <View style={{ marginBottom: 5 }} />
      <BottomNav />
    </BgGradient>
  );
}
