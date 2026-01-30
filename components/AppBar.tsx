import { Appbar } from "react-native-paper";
import { StackHeaderProps } from "@react-navigation/stack";

export default function AppBar({ navigation, back }: StackHeaderProps) {
  return (
    <Appbar.Header>
      <Appbar.Content title="MD Nav Demo" />
      {back ? (
        <Appbar.BackAction onPress={navigation.goBack} />
      ) : (
        <Appbar.Action
          icon="arrow-right"
          onPress={() => navigation.navigate("Second")}
        />
      )}
    </Appbar.Header>
  );
}
