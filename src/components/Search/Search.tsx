import { Button, Input } from "@rneui/themed";
import React from "react";
import { StyleSheet, View } from "react-native";

const Search = () => {
  return (
    <View style={styles.container}>
      <Input placeholder="apples, fries, soda..." />
      <Button title="Search" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
});
export default Search;
