import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type RootStackParams = {
  Home: undefined;
  AddFood: undefined;
};

export type AddFoodNavigationProps = NativeStackNavigationProp<
  RootStackParams,
  "Home"
>;

export type AddFoodModalProps = {
  onClose: () => void;
  visible: boolean;
};
