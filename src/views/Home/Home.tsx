import React from "react";
import { View, StyleSheet } from "react-native";

import Header from "../../components/Header";
import CallAction from "../../components/CallAction/CallAction";

const Home = () => {
  return (
    <View style={styles.container}>
      <Header />
      <CallAction />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "white",
    flex: 1,
  },
});

export default Home;
