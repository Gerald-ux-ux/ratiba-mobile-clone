import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Timesheet() {
  return (
    <View className="bg-white flex-1">
      <SafeAreaView edges={["top", "bottom"]}>
        <Text>Timesheet</Text>
      </SafeAreaView>
    </View>
  );
}
