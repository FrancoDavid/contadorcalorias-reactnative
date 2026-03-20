import React, { useCallback } from "react";
import { View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

import Header from "../../components/Header";
import CallAction from "../../components/CallAction/CallAction";

import { AddFoodNavigationProps } from "../../types";

const Home = () => {
  const { navigate } = useNavigation<AddFoodNavigationProps>();

  const handleAddFoodRedirect = useCallback(() => {
    navigate("AddFood");
  }, []);

  return (
    <View style={styles.container}>
      <Header />
      <CallAction title="Calories" onCallAction={handleAddFoodRedirect} />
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
