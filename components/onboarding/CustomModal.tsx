import { Text } from '@/components/nativewindui/Text'
import React from 'react'
import {
  ActivityIndicator,
  Modal,
  Pressable,
  SafeAreaView,
  View,
} from 'react-native'
import CloseIcon from '../icons/CloseIcon'

type Props = {
  children: React.ReactNode
  visible: boolean
  onClose: () => void
  title?: string
  isLoading?: boolean
}

const CustomModal = ({
  children,
  visible,
  onClose,
  title,
  isLoading,
}: Props) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
      className=" bg-white"
    >
      <SafeAreaView className="flex-1 bg-white p-4">
        {isLoading ? (
          <ActivityIndicator
            className="flex justify-center items-center h-full"
            size="large"
            color="#17937D"
          />
        ) : (
          <>
            <View className="flex flex-row items-center justify-between px-4">
              <Text fontWeight="Bold" className="text-xl p-4">
                {title}
              </Text>
              <Pressable
                className="w-9 h-9 flex justify-center items-center bg-[#DEF3F2] rounded-full"
                onPress={onClose}
              >
                <CloseIcon />
              </Pressable>
            </View>
            <View className="flex-1 bg-white">{children}</View>
          </>
        )}
      </SafeAreaView>
    </Modal>
  )
}

export default CustomModal
