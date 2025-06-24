import { LinearGradient } from 'expo-linear-gradient'
import { ReactNode } from 'react'
import { SafeAreaView, Text, View } from 'react-native'

export type GradientHeaderProps = {
  title: string
  subtitle?: string
  leftAction?: ReactNode
  rightAction?: ReactNode
  gradientColors?: readonly [string, string, ...string[]]
}

export function GradientHeader({
  title,
  subtitle,
  leftAction,
  rightAction,
  gradientColors = ['#009688', '#4CAF50'],
}: GradientHeaderProps) {
  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      className=""
      accessibilityRole="header"
      accessibilityLabel={title}
    >
      <View className="flex-row  px-4 py-8 items-start">
        {leftAction ? <View className="mr-4">{leftAction}</View> : null}
        <SafeAreaView className=" mt-24 flex-1">
          <Text
            className="text-white text-2xl font-semibold"
            accessibilityRole="header"
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              className="text-white/90 text-base mt-1"
              accessibilityLabel={subtitle}
            >
              {subtitle}
            </Text>
          ) : null}
        </SafeAreaView>
        {rightAction ? <View className="ml-4">{rightAction}</View> : null}
      </View>
    </LinearGradient>
  )
}
