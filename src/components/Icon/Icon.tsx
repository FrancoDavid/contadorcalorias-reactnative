import { MaterialIcons } from "@expo/vector-icons";

export const IconPlus = ({ size = 24, color = "white" }) => (
  <MaterialIcons name="add" size={size} color={color} />
);

export const IconBack = ({ size = 24, color = "white" }) => (
  <MaterialIcons name="arrow-back-ios" size={size} color={color} />
);

export const IconClose = ({ size = 24, color = "white" }) => (
  <MaterialIcons name="close" size={size} color={color} />
);
