import { View, ScrollView } from "react-native";
import ProductCard from "./product";

export default function ProductRow() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginTop: 10 }}
    >

      <ProductCard
        image={require("../assets/prod1.jpg")}
        overlayImage={require("../assets/prod1(1).png")}
      />


      <ProductCard
        image={require("../assets/prod2.png")}
        overlayColor="#D3CEC8"
      />
    </ScrollView>
  );
}
