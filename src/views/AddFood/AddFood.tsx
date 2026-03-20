import React, { useCallback, useState } from "react";
import { View, StyleSheet } from "react-native";

import Header from "../../components/Header";
import CallAction from "../../components/CallAction/CallAction";
import Search from "../../components/Search";
import AddFoodModal from "../../components/AddFoodModal";

const AddFood = () => {
  const [showAddFoodModal, setShowAddFoodModal] = useState<boolean>(false);

  const handleOpenAddFoodModal = useCallback(() => {
    setShowAddFoodModal(true);
  }, []);
  const handleCloseAddFoodModal = useCallback(() => {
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
