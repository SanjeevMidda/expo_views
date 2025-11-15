import { StyleSheet, Text, View, useColorScheme } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { Colors } from "../constants/Colors";

const pageOne = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme];

  return (
    <View style={theme.background}>
      <Text style={theme.text}>pageOne</Text>

      <Link href="/">🏡</Link>
    </View>
  );
};

export default pageOne;

const styles = StyleSheet.create({});
