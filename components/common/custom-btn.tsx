import { cn } from "@/lib/utils";
import React from "react";
import { Button } from "../nativewindui/button";
import { Text } from "../nativewindui/Text";

export default function CustomBtn({
  variant = "primary",
  children,
  disabled,
  onPress,
  classname,
}: {
  variant?: "primary" | "secondary" | "tonal" | "plain" | "destructive";
  children: React.ReactNode;
  disabled?: boolean;
  classname?: string;
  onPress?: () => void;
}) {
  return (
    <Button
      variant={variant}
      disabled={disabled}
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
      <Text variant="body">{children}</Text>
    </Button>
  );
}
