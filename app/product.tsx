import { View, Text, Image } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

type ProductCardProps = {
  image: any;
  overlayImage?: any;
  overlayColor?: string;
};

export default function ProductCard({
  image,
  overlayImage,
  overlayColor,
}: ProductCardProps) {
  return (
    <View
      style={{
        width: 168,
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        borderWidth: 1.2,
        borderColor: "#DBDBDB",
        overflow: "hidden",
        marginRight: 12,
      }}
    >

      <View style={{ width: "100%", height: 156, position: "relative" }}>

        <Image
          source={image}
          style={{ width: "100%", height: "100%" }}
          resizeMode="cover"
        />


        {overlayImage && (
          <Image
            source={overlayImage}
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              top: 0,
              left: 0,
            }}
            resizeMode="cover"
          />
        )}


        {!overlayImage && overlayColor && (
          <View
            style={{
              backgroundColor: overlayColor,
              width: "100%",
              height: "100%",
              position: "absolute",
              top: 0,
              left: 0,
              overflow: "hidden",
              opacity: 0.5,
              zIndex: 0,
            }}
          />
        )}
      </View>


      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginTop: 8,
          marginLeft: 8,
        }}
      >
        ₹1,199.00
      </Text>


      <Text
        style={{
          marginLeft: 8,
          marginRight: 8,
          marginTop: 4,
          fontSize: 12,
          color: "#555",
        }}
        numberOfLines={2}
      >
        Zara Mini Cross-body Bag Zara Minis-body Bag
      </Text>


      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: 8,
          marginTop: 6,
          marginBottom: 10,
        }}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <FontAwesome
            key={star}
            name="star"
            size={14}
            color="#FFC107"
            style={{ marginRight: 2 }}
          />
        ))}
        <Text style={{ marginLeft: 4, fontSize: 12, color: "#777" }}>120</Text>
      </View>
    </View>
  );
}
