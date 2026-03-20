import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Header from "../../components/Header";

const AddFood = () => {
  return (
    <View style={styles.container}>
      <Header />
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

export default AddFood;
