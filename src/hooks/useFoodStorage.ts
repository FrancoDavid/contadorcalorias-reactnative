import AsyncStorage from "@react-native-async-storage/async-storage";

import { Food } from "../types";

const useFoodStorage = () => {
  const MY_FOOD_KEY = "@MyFood:Key";

  const handleSaveFood = async (food: Food) => {
    try {
      const currentSavedFood = await AsyncStorage.getItem(MY_FOOD_KEY);
      console.log(currentSavedFood);
      if (currentSavedFood) {
        const currentSavedFoodParse = JSON.parse(currentSavedFood);
        console.log(currentSavedFoodParse);
        currentSavedFoodParse.push({
          calories: food.calories,
          nane: food.name,
          amount: food.amount,
        });

        await AsyncStorage.setItem(
          MY_FOOD_KEY,
          JSON.stringify(currentSavedFoodParse),
        );
      } else {
        await AsyncStorage.setItem(
          MY_FOOD_KEY,
          JSON.stringify({
            calories: food.calories,
            nane: food.name,
            amount: food.amount,
          }),
        );
      }
      return Promise.resolve();
    } catch (err) {
      return Promise.reject(err);
    }
  };
  const handleGetFoods = async () => {
    try {
      const foods = await AsyncStorage.getItem(MY_FOOD_KEY);

      if (foods) {
        const parsedFoods = JSON.parse(foods);
        return Promise.resolve(parsedFoods);
      }

      return Promise.resolve([]);
    } catch (err) {
      return Promise.reject(err);
    }
  };

  return {
    onSavedFood: handleSaveFood,
    onGetFoods: handleGetFoods,
  };
};

// guaradar informacion
// obtener informacion

export default useFoodStorage;
