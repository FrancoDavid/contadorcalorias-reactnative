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
  onClose: (shouldUpated?: boolean) => void;
  visible: boolean;
};

export type Food = {
  calories: string;
  name: string;
  amount: string;
};
