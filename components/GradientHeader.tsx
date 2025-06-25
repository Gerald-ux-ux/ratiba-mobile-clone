import clsx from 'clsx'
import { LinearGradient } from 'expo-linear-gradient'
import { ReactNode } from 'react'
import { SafeAreaView, Text, View } from 'react-native'

export type GradientHeaderProps = {
  title: string
  subtitle?: string
  leftAction?: ReactNode
  rightAction?: ReactNode
  gradientColors?: readonly [string, string, ...string[]]
  fontWeight?:
    | 'thin'
    | 'extraLight'
    | 'light'
    | 'regular'
    | 'medium'
    | 'semibold'
    | 'bold'
    | 'extraBold'
    | 'black'
}

export function GradientHeader({
  title,
  subtitle,
  leftAction,
  rightAction,
  gradientColors = ['#107E76', '#C5C773'],
  fontWeight = 'regular',
}: GradientHeaderProps) {
  return (
    <LinearGradient
      colors={['#107E76', '#3CBFAD', '#C5C773']}
      locations={[0, 0.7, 1]}
      start={{ x: 0, y: 0.1 }}
      end={{ x: 1, y: 0.9 }}
      className=""
      accessibilityRole="header"
      accessibilityLabel={title}
    >
      <View className="flex-row  px-4 py-8 items-start">
        {leftAction ? <View className="mr-4">{leftAction}</View> : null}
        <SafeAreaView className=" mt-24 flex-1">
          <Text
            className={clsx(
              'text-white text-2xl',
              fontWeight === 'bold' && 'font-bold',
              fontWeight === 'semibold' && 'font-semibold',
              fontWeight === 'medium' && 'font-medium',
              fontWeight === 'regular' && 'font-regular',
            )}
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
