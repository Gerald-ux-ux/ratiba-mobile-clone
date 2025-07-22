// GradientHeader component (Top bar component used across all screens on the app)
// ----------------------
// Renders a header with a diagonal gradient background, optional left/right actions, and a title/subtitle.
// The title uses a dynamic font weight based on the fontWeight prop.

// eslint-disable-next-line
import clsx from "clsx";
import { LinearGradient } from "expo-linear-gradient";
import { ReactNode } from "react";
import { SafeAreaView, Text, View } from "react-native";

export type GradientHeaderProps = {
  title?: string;
  subtitle?: string;
  leftAction?: ReactNode;
  rightAction?: ReactNode;
  // fontWeight controls the Lexend font variant for the title text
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
}: GradientHeaderProps) {
  // Maps fontWeight prop to the correct Lexend font family name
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
  // Use the mapped font family, fallback to Lexend-Regular if not found
  const fontFamily = lexendFontMap[fontWeight] || "Lexend-Regular";

  return (
    <LinearGradient
      colors={["#107E76", "#3CBFAD", "#C5C773"]}
      locations={[0, 0.7, 1]}
      start={{ x: 0, y: 0.1 }}
      end={{ x: 1, y: 0.9 }}
      className=""
      accessibilityRole="header"
      accessibilityLabel={title}
    >
      <View className={clsx("flex-row  px-4 items-start", title ? "py-8" : "")}>
        {leftAction ? <View className="mr-4">{leftAction}</View> : null}
        <SafeAreaView
          className={clsx(
            "flex-1",
            title ? "py-8 ios:mt-20 android:mt-8" : "android:mt-16"
          )}
        >
          <Text
            // Title uses dynamic Lexend font family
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
        </SafeAreaView>
        {rightAction ? <View className="ml-4 mt-8">{rightAction}</View> : null}
      </View>
    </LinearGradient>
  );
}
