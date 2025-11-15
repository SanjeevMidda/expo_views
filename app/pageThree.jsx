import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

const pageThree = () => {
  return (
    <View>
      <Text>pageThree</Text>
      <Link href="/">🏡</Link>
    </View>
  );
};

export default pageThree;

const styles = StyleSheet.create({});
