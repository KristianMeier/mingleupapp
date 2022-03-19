import React from "react";
import { Alert, TouchableOpacity, Image, View } from "react-native";
import styles from "../../assets/styles";
import plus from "../../assets/plus.png";

export function PictureAlert() {
  Alert.alert("Placeholder", "This is a Placeholder?", [
    {
      text: "Do nothing",
      onPress: () => {},
    }
  ]);
}

export function MiddleButtonAlert() {
  const showAlert = () => {
    Alert.alert("MingleUp", "Click below to sign up", [
      {
        text: "20.00, 21/5: Restaurant Y",
        onPress: () => Alert.alert("Thank you", "Thank you for signing op"),
      },
      {
        text: "20.00, 22/5: Bar Place Z",
        onPress: () => Alert.alert("Thank you", "Thank you for signing op"),
      },
      {
        text: "20.00, 22/5: Bar Place X",
        onPress: () => Alert.alert("Thank you", "Thank you for signing op"),
      },
    ]);
  };
  return (
    <TouchableOpacity onPress={showAlert}>
      <View style={styles.tabBarIcon}>
        <Image source={plus} style={styles.iconPlus} />
      </View>
    </TouchableOpacity>
  );
}
