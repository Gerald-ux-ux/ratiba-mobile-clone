import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Chats() {
  return (
    <SafeAreaView edges={["top", "bottom"]} className="flex-1 bg-white">
      <Text>This is the chats</Text>
    </SafeAreaView>
  );
}
