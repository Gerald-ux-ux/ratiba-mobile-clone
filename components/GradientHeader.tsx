// eslint-disable-next-line
import clsx from "clsx";
import { LinearGradient } from "expo-linear-gradient";
import { ReactNode } from "react";
import {
  AccessibilityRole,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Main GradientHeader component
export function GradientHeader({
  children,
  className,
  accessibilityRole = "header" as AccessibilityRole,
  accessibilityLabel,
}: {
  children: ReactNode;
  className?: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityLabel?: string;
}) {
  return (
    <LinearGradient
      colors={["#0D7377", "#14A085", "#C5C773"]}
      locations={[0, 0.7, 1]}
      start={{ x: 0, y: 0.1 }}
      end={{ x: 1, y: 0.9 }}
      className=""
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
    >
      <SafeAreaView
        className={clsx(className ? className : "ios:mt-12 android:mt-8")}
      >
        {children}
      </SafeAreaView>
    </LinearGradient>
  );
}

// Slot components for different areas
export function HeaderLeft({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <View className={clsx("flex-shrink-0", className)}>{children}</View>;
}

export function HeaderCenter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <View className={clsx("flex-1", className)}>{children}</View>;
}

export function HeaderRight({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <View className={clsx("flex-shrink-0 ml-4", className)}>{children}</View>
  );
}

export function HeaderRow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <View
      className={clsx("flex-row items-start justify-between px-4", className)}
    >
      {children}
    </View>
  );
}

// Helper components for common patterns
export function HeaderTitle({
  children,
  fontWeight = "regular",
  className,
}: {
  children: ReactNode;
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
  className?: string;
}) {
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
    <Text
      style={{ fontFamily }}
      className={clsx("text-white text-lg", className)}
      accessibilityRole="header"
    >
      {children}
    </Text>
  );
}

export function HeaderSubtitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Text
      className={clsx("text-white/90 text-[12px] mt-1", className)}
      accessibilityLabel={typeof children === "string" ? children : undefined}
    >
      {children}
    </Text>
  );
}

export function HeaderOnboardingStep({
  step,
  totalSteps,
  fontWeight = "regular",
  className,
}: {
  step: number;
  totalSteps: number;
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
  className?: string;
}) {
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
    <View className={clsx("mb-2", className)}>
      <Text
        style={{ fontFamily }}
        className="text-white text-lg"
        accessibilityRole="header"
      >
        {step} of {totalSteps}
      </Text>
    </View>
  );
}

export function HeaderProfile({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <View
      className={clsx("gap-2 h-48 justify-end flex items-center", className)}
    >
      {children}
    </View>
  );
}

export function HeaderProfileAvatar({
  initials,
  fontWeight = "regular",
  className,
}: {
  initials: string;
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
  className?: string;
}) {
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
    <View
      className={clsx(
        "bg-[#F2F2F2] items-center flex justify-center rounded-full w-16 h-16",
        className
      )}
    >
      <Text style={{ fontFamily }} className="text-center text-2xl">
        {initials}
      </Text>
    </View>
  );
}

export function HeaderProfileName({
  name,
  fontWeight = "regular",
  className,
}: {
  name: string;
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
  className?: string;
}) {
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
    <Text
      className={clsx("text-lg text-white", className)}
      style={{ fontFamily }}
    >
      {name}
    </Text>
  );
}

export function HeaderProfileEmail({
  email,
  fontWeight = "regular",
  className,
}: {
  email: string;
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
  className?: string;
}) {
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
    <Text className={clsx("text-white", className)} style={{ fontFamily }}>
      {email}
    </Text>
  );
}

export function HeaderProfileAction({
  label,
  onPress,
  className,
}: {
  label: string;
  onPress: () => void;
  className?: string;
}) {
  return (
    <TouchableOpacity
      className={clsx(
        "py-2 px-4 mb-4 rounded-3xl border border-secondary",
        className
      )}
      onPress={onPress}
    >
      <Text className="text-white">{label}</Text>
    </TouchableOpacity>
  );
}
