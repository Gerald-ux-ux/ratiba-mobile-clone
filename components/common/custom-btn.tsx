import { cn } from "@/lib/utils";
import React from "react";
import { ActivityIndicator } from "react-native";
import { Button } from "../nativewindui/button";
import { Text } from "../nativewindui/Text";

export default function CustomBtn({
  variant = "primary",
  children,
  disabled,
  onPress,
  classname,
  isLoading,
}: {
  variant?: "primary" | "secondary" | "tonal" | "plain" | "destructive";
  children: React.ReactNode;
  disabled?: boolean;
  classname?: string;
  onPress?: () => void;
  isLoading?: boolean;
}) {
  return (
    <Button
      variant={variant}
      disabled={disabled || isLoading}
      onPress={onPress}
      className={cn(
        classname,

        variant === "primary",
        variant === "secondary",
        variant === "tonal",
        variant === "destructive",
        variant === "plain"
      )}
    >
      {isLoading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text variant="body">{children}</Text>
      )}
    </Button>
  );
}
