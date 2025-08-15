// eslint-disable-next-line
import clsx from "clsx";
import { LinearGradient } from "expo-linear-gradient";
import { ReactNode } from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export type GradientHeaderProps = {
  title?: string;
  subtitle?: string;
  leftAction?: ReactNode;
  rightAction?: ReactNode;
  classname?: string;
  onboarding?: {
    step: number;
    totalSteps: number;
  };
  profile?: {
    initials?: string;
    full_name?: string;
    email?: string;
    action?: {
      label: string;
      handlePress: () => void;
    };
  };
  fontWeight?:
    | "thin"
    | "extraLight"
    | "light"
    | "regular"
    | "medium"
    | "semibold"
    | "bold"
    | "extraBold"
    | "black";
};

export function GradientHeader({
  title,
  subtitle,
  leftAction,
  rightAction,
  fontWeight = "regular",
  onboarding,
  profile,
  classname,
}: GradientHeaderProps) {
  const lexendFontMap: Record<string, string> = {
    thin: "Lexend-Thin",
    extraLight: "Lexend-ExtraLight",
    light: "Lexend-Light",
    regular: "Lexend-Regular",
    medium: "Lexend-Medium",
    semibold: "Lexend-SemiBold",
    bold: "Lexend-Bold",
    extraBold: "Lexend-ExtraBold",
    black: "Lexend-Black",
  };
  const fontFamily = lexendFontMap[fontWeight] || "Lexend-Regular";

  return (
    <LinearGradient
      colors={["#0D7377", "#14A085", "#C5C773"]}
      locations={[0, 0.7, 1]}
      start={{ x: 0, y: 0.1 }}
      end={{ x: 1, y: 0.9 }}
      className=""
      accessibilityRole="header"
      accessibilityLabel={title}
    >
      <View className={clsx("px-4", title ? "py-8" : "")}>
        {leftAction ? <View className="mb-4">{leftAction}</View> : null}
        <SafeAreaView
          className={clsx(classname ? classname : "ios:mt-12 android:mt-8")}
        >
          <View className="flex-row items-start justify-between">
            <View className="flex-1">
              {onboarding && (
                <View className="mb-2">
                  <Text
                    style={{ fontFamily }}
                    className="text-white text-lg"
                    accessibilityRole="header"
                  >
                    {onboarding?.step} of {onboarding?.totalSteps}
                  </Text>
                </View>
              )}
              <Text
                style={{ fontFamily }}
                className={clsx("text-white text-lg")}
                accessibilityRole="header"
              >
                {title ? title : null}
              </Text>
              {subtitle ? (
                <Text
                  className="text-white/90 text-[12px] mt-1"
                  accessibilityLabel={subtitle}
                >
                  {subtitle}
                </Text>
              ) : null}
            </View>
            {rightAction ? <View className="ml-4">{rightAction}</View> : null}
          </View>

          {profile && (
            <View className="gap-2 h-56 justify-end flex items-center">
              <View className="bg-[#F2F2F2] items-center flex justify-center rounded-full w-16 h-16">
                <Text style={{ fontFamily }} className="text-center  text-2xl ">
                  {profile.initials}
                </Text>
              </View>

              <Text className="text-lg text-white" style={{ fontFamily }}>
                {profile.full_name}
              </Text>
              <Text className=" text-white" style={{ fontFamily }}>
                {profile.email}
              </Text>

              <TouchableOpacity
                className="py-2 px-4 mb-4 rounded-3xl border border-secondary"
                onPress={profile.action?.handlePress}
              >
                <Text className="text-white">{profile.action?.label}</Text>
              </TouchableOpacity>
            </View>
          )}
        </SafeAreaView>
      </View>
    </LinearGradient>
  );
}
