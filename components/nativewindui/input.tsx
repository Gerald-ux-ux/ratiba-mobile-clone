import { cn } from '@/lib/utils';
import * as React from 'react';
import {
  KeyboardTypeOptions,
  Text,
  TextInput,
  TextInputProps,
} from 'react-native';

export function Input({
  placeholder,
  onChangeText,
  label,
  keyboardType,
  className,
  value,
  secureTextEntry,
  ...props
}: {
  placeholder?: string;
  onChangeText?: (text: string) => void;
  label?: string;
  keyboardType?: KeyboardTypeOptions;
  className?: string;
  value?: string;
  secureTextEntry?: boolean;
} & Omit<
  TextInputProps,
  'onChangeText' | 'placeholder' | 'keyboardType' | 'value' | 'secureTextEntry'
>) {
  return (
    <>
      {label && <Text className="text-sm text-gray-500 mb-2 ">{label}</Text>}
      <TextInput
        placeholder={placeholder}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        value={value}
        secureTextEntry={secureTextEntry}
        placeholderTextColor="#CFCFCF"
        className={cn(
          'flex-col border border-[#A3A3A3] rounded-[4px] p-2 w-full',
          className
        )}
        {...props}
      />
    </>
  );
}
