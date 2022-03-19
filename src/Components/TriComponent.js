import React from "react";
import { View, Image, TouchableOpacity } from "react-native";
import { PictureAlert } from "./AlertFunction";

export function Tricomponent({ sourceProp }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image
        style={{
          width: 100,
          height: 100,
        }}
        source={require("../../assets/logo.jpg")}
      ></Image>
      <TouchableOpacity
        onPress={PictureAlert}
      >
        <Image
          style={{
            marginTop: 10,
            width: 200,
            height: 200,
            borderRadius: 100,
            borderWidth: 2,
          }}
          source={sourceProp}
        ></Image>
      </TouchableOpacity>
    </View>
  );
}

// Login : sign-in
// My Signups : list-ul
// Events: glass-cheers
// Account : home
