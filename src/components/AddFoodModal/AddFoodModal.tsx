import React, { FC } from "react";
import { Modal, StyleSheet, View, Text } from "react-native";
import { Button, Input } from "@rneui/themed";

import { AddFoodModalProps } from "../../types";
import { IconClose, IconPlus } from "../Icon/Icon";

const AddFoodModal: FC<AddFoodModalProps> = ({ onClose, visible }) => {
  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      transparent
      animationType="slide"
    >
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Button type="clear" onPress={onClose}>
              <IconClose color="black" />
            </Button>
          </View>
          <View style={styles.main}>
            <Text style={styles.title}>Add Food</Text>
            <View style={styles.formItem}>
              <View style={styles.inputContainer}>
                <Input />
              </View>
              <View style={styles.legendContainer}>
                <Text>Kcal</Text>
              </View>
            </View>
            <View style={styles.formItem}>
              <View style={styles.inputContainer}>
                <Input />
              </View>
              <View style={styles.legendContainer}>
                <Text>Name</Text>
              </View>
            </View>
            <View style={styles.formItem}>
              <View style={styles.inputContainer}>
                <Input />
              </View>
              <View style={styles.legendContainer}>
                <Text>Provision</Text>
              </View>
            </View>
          </View>
          <Button>
            <IconPlus /> Add
          </Button>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  content: {
    width: "75%",
    backgroundColor: "white",
    padding: 18,
    borderRadius: 24,
  },
  header: {
    justifyContent: "center",
    alignItems: "flex-end",
  },
  main: {
    margin: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  formItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  inputContainer: {
    flex: 2,
  },
  legendContainer: {
    flex: 1,
  },
});

export default AddFoodModal;
