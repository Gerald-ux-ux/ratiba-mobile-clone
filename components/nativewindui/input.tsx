import { cn } from '@/lib/utils'
import {
  KeyboardAvoidingView,
  KeyboardTypeOptions,
  Text,
  TextInput,
} from 'react-native'

export function Input({
  placeholder,
  onChangeText,
  label,
  keyboardType,
  className,
}: {
  placeholder?: string
  onChangeText?: (text: string) => void
  label?: string
  keyboardType?: KeyboardTypeOptions
  className?: string
}) {
  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 w-full">
      {label && <Text className="text-sm text-gray-500 mb-2 ">{label}</Text>}
      <TextInput
        placeholder={placeholder}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        className={cn(
          'flex-col border border-gray-300 rounded-md p-2 w-full',
          className,
        )}
      />
    </KeyboardAvoidingView>
  )
}
