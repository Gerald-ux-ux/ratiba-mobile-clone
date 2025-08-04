import { cn } from '@/lib/utils';
import { KeyboardAvoidingView, Text } from 'react-native';
import { OtpInput as OtpInputComponent } from 'react-native-otp-entry';

export function OtpInput({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <KeyboardAvoidingView
      behavior="padding"
      className={cn('flex-1 mt-4 w-full', className)}
    >
      {label && <Text className="text-sm text-gray-500 mb-2 ">{label}</Text>}

      <OtpInputComponent
        numberOfDigits={6}
        onTextChange={text => console.log(text)}
        focusColor="red"
      />
    </KeyboardAvoidingView>
  );
}
