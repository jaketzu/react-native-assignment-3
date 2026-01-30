import { Text, View } from "react-native";
import { StackScreenProps } from "@react-navigation/stack";

import globalStyles from "../global";
import { RootStackParamList } from "../App";

type ScreenProps = StackScreenProps<RootStackParamList>;

export default function SecondScreen({ navigation, route }: ScreenProps) {
  return (
    <View style={globalStyles.screenContainer}>
      <Text>SecondScreen</Text>
    </View>
  );
}
