import { cn } from '@/lib/utils'
import React from 'react'
import { Button } from '../nativewindui/button'
import { Text } from '../nativewindui/Text'

export default function CustomBtn({
  variant = 'primary',
  children,
  disabled,
  onPress,
}: {
  variant?: 'primary' | 'secondary' | 'tonal' | 'plain'
  children: React.ReactNode
  disabled?: boolean
  onPress?: () => void
}) {
  return (
    <Button
      variant={variant}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        'w-full mt-6 rounded-sm',
        variant === 'primary',
        variant === 'secondary',
        variant === 'tonal',
        variant === 'plain',
      )}
    >
      <Text variant="body">{children}</Text>
    </Button>
  )
}
