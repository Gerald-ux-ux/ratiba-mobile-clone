import { Tabs } from "expo-router";
import { SafeAreaView, Text, View } from "react-native";
import {
  CalendarIcon,
  ChatBubbleOvalLeftIcon,
  HomeIcon,
  UserIcon,
} from "react-native-heroicons/outline";

type TabItem = {
  name: string;
  title: string;
  headerShown?: boolean;
  icon: React.ElementType;
};

const tabsConfig: TabItem[] = [
  {
    name: "index",
    title: "Home",
    headerShown: false,
    icon: HomeIcon,
  },
  {
    name: "shifts",
    title: "Shifts",
    headerShown: false,
    icon: CalendarIcon,
  },
  {
    name: "chats",
    title: "Chats",
    headerShown: false,
    icon: ChatBubbleOvalLeftIcon,
  },
  {
    name: "profile",
    title: "Profile",
    headerShown: false,
    icon: UserIcon,
  },
];
export default function TabLayout() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#17937D",
          tabBarInactiveTintColor: "#B0B0B0",
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#fff",
            height: 70,
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 10,
            borderTopColor: "#B0B0B0",
            elevation: 2,
          },
        }}
      >
        {tabsConfig.map((tab) => (
          <Tabs.Screen
            key={tab.name}
            name={tab.name}
            options={{
              title: tab.title,
              tabBarIcon: ({ focused }) => (
                <View
                  className={`flex items-center mb-2 size-8 rounded-full justify-center ${
                    focused ? "bg-brand-green-600" : ""
                  }`}
                >
                  <tab.icon size={20} color={focused ? "#17937D" : "#B0B0B0"} />
                </View>
              ),
              tabBarLabel: ({ focused, color }) => (
                <Text
                  style={{
                    color,
                    fontWeight: "normal",
                  }}
                >
                  {tab.title}
                </Text>
              ),
            }}
          />
        ))}
      </Tabs>
    </SafeAreaView>
  );
}
