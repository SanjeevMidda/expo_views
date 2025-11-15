import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

const pageTwo = () => {
  return (
    <View>
      <Text>pageTwo</Text>

      <Link href="/">🏡</Link>
    </View>
  );
};

export default pageTwo;

const styles = StyleSheet.create({});
