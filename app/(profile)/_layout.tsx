import { Stack } from "expo-router";

export default function ProfileLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="documents" />
      <Stack.Screen name="organizations" />
      <Stack.Screen name="records" />
      <Stack.Screen name="privacy-security" />
      <Stack.Screen name="timesheet" />
      <Stack.Screen name="earnings" />
      <Stack.Screen name="edit" />

      <Stack.Screen name="bank-details" />

    </Stack>
  );
}
