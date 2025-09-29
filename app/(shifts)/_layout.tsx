import { Stack } from "expo-router";

export default function ShiftsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="pending-shifts" />
      <Stack.Screen name="rejected-shifts" />
      <Stack.Screen name="[id]/shift-details" />
      <Stack.Screen name="select-shift/[colleagueId]/index" />
      <Stack.Screen name="swap-shift/review" />
      <Stack.Screen name="swap-request/[id]" />
      <Stack.Screen name="swapped-shifts" />
    </Stack>
  );
}
