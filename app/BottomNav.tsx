import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons, MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function BottomNav() {
    return (
        <View
            style={{
                width: "100%",
                height: 85,
                backgroundColor: "#FFFFFF",
                flexDirection: "row",
                justifyContent: "space-around",
                alignItems: "center",


                shadowColor: "#000",
                shadowOffset: { width: 0, height: -2 },
                shadowOpacity: 0.1,
                shadowRadius: 6,
                elevation: 10,
            }}
        >

            <TouchableOpacity style={{ alignItems: "center" }}>
                <Ionicons name="home-outline" size={26} color="black" />
                <Text style={{ fontSize: 12 }}>Home</Text>
            </TouchableOpacity>


            <TouchableOpacity className="items-center justify-center relative w-12 h-14">
                <MaterialCommunityIcons
                    name="emoticon-outline"
                    size={22}
                    color="#222"
                />
                <Text className="text-[12px] text-black mt-1">For you!</Text>

            </TouchableOpacity>



            <TouchableOpacity
                style={{
                    width: 68,
                    height: 68,
                    borderRadius: 34,
                    backgroundColor: "#EFEFF4",
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: -30,
                    shadowColor: "#999",
                    shadowOpacity: 0.3,
                    shadowOffset: { width: 0, height: 1 },
                    shadowRadius: 8,
                    elevation: 6,
                }}
            >
                <Ionicons name="chatbubble-ellipses-outline" size={30} color="black" />
                <Text style={{ fontSize: 11, marginTop: 2 }}>AI Pal</Text>
            </TouchableOpacity>


            <TouchableOpacity style={{ alignItems: "center" }}>
                <MaterialIcons name="face-retouching-natural" size={26} color="black" />
                <Text style={{ fontSize: 12 }}>Hire an Artist</Text>
            </TouchableOpacity>


            <TouchableOpacity
                style={{
                    alignItems: "center",
                    backgroundColor: "#EFEAFE",
                    paddingVertical: 6,
                    paddingHorizontal: 10,
                    borderRadius: 14,
                }}
            >
                <Ionicons name="sparkles-outline" size={22} color="#6A4DF7" />
                <Text
                    style={{
                        fontSize: 12,
                        color: "#6A4DF7",
                        textDecorationLine: "underline",
                    }}
                >
                    All Features
                </Text>
            </TouchableOpacity>
        </View>
    );
}
