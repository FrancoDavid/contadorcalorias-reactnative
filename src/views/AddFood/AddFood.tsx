import React, { useCallback, useState } from "react";
import { View, StyleSheet, Alert } from "react-native";

import Header from "../../components/Header";
import CallAction from "../../components/CallAction/CallAction";
import Search from "../../components/Search";
import AddFoodModal from "../../components/AddFoodModal";

import useFoodStorage from "../../hooks/useFoodStorage";

const AddFood = () => {
  const [showAddFoodModal, setShowAddFoodModal] = useState<boolean>(false);
  const { onGetFoods } = useFoodStorage();

  const handleOpenAddFoodModal = useCallback(() => {
    setShowAddFoodModal(true);
  }, []);
  const handleCloseAddFoodModal = useCallback((shouldUpdate?: boolean) => {
    shouldUpdate && Alert.alert("Add Food Success!");
    setShowAddFoodModal(false);
  }, []);

  return (
    <View style={styles.container}>
      <Header />
      <CallAction title="Add Food" onCallAction={handleOpenAddFoodModal} />
      <Search />
      <AddFoodModal
        visible={showAddFoodModal}
        onClose={handleCloseAddFoodModal}
      />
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
