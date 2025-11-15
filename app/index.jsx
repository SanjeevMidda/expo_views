import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import Cat from "../assets/img/cat.jpeg";
import { Link } from "expo-router";
import "expo-router/entry";

const Home = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>guji</Text>
      <Text style={styles.text}>muji</Text>

      <Image source={Cat} style={styles.img} />

      {/* <View style={styles.box}>
        <Text>1</Text>
      </View> */}

      <Link href="/pageOne">page One</Link>
      <Link href="/pageTwo">page Two</Link>
      <Link href="pageThree">page Three</Link>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 100,
    fontWeight: 100,
  },
  box: {
    borderRadius: 10,
    backgroundColor: "blue",
    padding: 80,
  },
  img: {
    borderRadius: 200,
    width: "80%",
    marginTop: 40,
  },
});
