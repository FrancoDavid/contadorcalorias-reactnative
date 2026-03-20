import React from "react";
import { StyleSheet, View, Text, Image } from "react-native";
import { Button } from "@rneui/themed";

import { IconPlus } from "../Icon";

const CallAction = ({ title, onCallAction }) => {
  const handleAddFoodPress = () => {
    onCallAction();
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentLeft}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.contentRigth}>
        <Button size="sm" onPress={handleAddFoodPress}>
          <IconPlus />
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginVertical: 20,
  },
  contentLeft: {
    flex: 1,
    justifyContent: "center",
  },
  contentRigth: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default CallAction;
