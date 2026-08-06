import React from "react";
import { StyleSheet, View } from "react-native";
import IdentityCard from "./identityCard";
import { ImageSourcePropType } from "react-native";

export type InspectionType = "exterior" | "interior" | "odometer" | "tyre" | "safety";

export interface InspectionItem {
  key: InspectionType;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
  type: "exterior" | "interior" | "odometer" | "tyre" | "safety" | "national-id";
}

const INSPECTION_ITEMS: InspectionItem[] = [
  {
    key: "exterior",
    title: "Exterior Photos",
    subtitle: "Front, back, left & right",
    type: "exterior",
     image: require("../../../../assets/images/exterior-img.png"),
  },
  {
    key: "interior",
    title: "Interior Photos",
    subtitle: "Dashboard, seats, etc",
    type: "interior",
    image: require("../../../../assets/images/exterior-img.png"),
  },
  {
    key: "odometer",
    title: "Odometer Photo",
    subtitle: "Clear odometer reading",
    type: "odometer",
    image: require("../../../../assets/images/exterior-img.png"),
  },
  {
    key: "tyre",
    title: "Tyre Condition",
    subtitle: "All tyres are in good condition",
    type: "tyre",
    image: require("../../../../assets/images/exterior-img.png"),
  },
  {
    key: "safety",
    title: "Safety Equipment",
    subtitle: "Seatbelts, airbag,etc",
    type: "safety",
    image: require("../../../../assets/images/exterior-img.png"),
  },
];

interface InspectionCardListProps {
  photos: Record<InspectionType, string | null>;
  onCardPress: (key: InspectionType) => void;
}

export const InspectionCardList: React.FC<InspectionCardListProps> = ({
  photos,
  onCardPress,
}) => {
  return (
    <View style={styles.cardsContainer}>
      {INSPECTION_ITEMS.map((item) => (
        <IdentityCard
          key={item.key}
          type={item.type}
          title={item.title}
          subtitle={item.subtitle}
          image={item.image}
          isCaptured={!!photos[item.key]}
          onPressCheck={() => onCardPress(item.key)}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  cardsContainer: {
    gap: 8,
  },
});