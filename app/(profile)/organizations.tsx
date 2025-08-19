import BackBtn from "@/components/common/back-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";
import { ScrollView, Text, View } from "react-native";
import { InformationCircleIcon } from "react-native-heroicons/outline";
export default function Organizations() {
  const organizations = [
    {
      name: "The Nairobi Hospital",
      branch: "Arwings Kodheck, Branch",
      status: "Permanent Employee",
      earnings: "KES 1,200 per hour",
      hours: "(40hr week)",
      extra: "KES 1,200 for every extra hour worked",
      date: "Started 24 July 2018",
    },
    {
      name: "The Nairobi Hospital",
      branch: "Arwings Kodheck, Branch",
      status: "Permanent Consultant",
      earnings: "KES 1,200 per hour",
      hours: "(40hr week)",
      extra: "Extra income is per procedure",
      date: "Started 24 July 2018",
    },
    {
      name: "The Nairobi Hospital",
      branch: "Arwings Kodheck, Branch",
      status: "Contract Employee",
      earnings: "KES 1,200 per hour",
      hours: "(20hr week)",
      extra: "KES 1,200 for every extra hour worked",
      date: "Started 24 July 2018",
    },
    {
      name: "The Nairobi Hospital",
      branch: "Arwings Kodheck, Branch",
      status: "Locum Employee",
      earnings: "KES 1,200 per hour",
      date: "Started 24 July 2018",
    },
    {
      name: "The Nairobi Hospital",
      branch: "Arwings Kodheck, Branch",
      status: "Contract Consultant",
      earnings: "Paid per procedure performed/per patient seen",
      date: "Started 24 July 2018",
    },
    {
      name: "The Nairobi Hospital",
      branch: "Arwings Kodheck, Branch",
      status: "Locum Consultant",
      earnings: "Paid per procedure performed/per patient seen",
      date: "Started 24 July 2018",
    },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Permanent Employee":
        return "bg-orange-100 text-orange-500";
      case "Permanent Consultant":
        return "bg-teal-100 text-teal-500";
      case "Contract Employee":
        return "bg-orange-100 text-orange-500";
      case "Locum Employee":
        return "bg-orange-100 text-orange-500";
      case "Contract Consultant":
        return "bg-teal-100 text-teal-500";
      case "Locum Consultant":
        return "bg-teal-100 text-teal-500";
      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <View className="bg-white flex-1">
      <GradientHeader>
        <HeaderRow className="flex my-4 items-center">
          <HeaderLeft>
            <BackBtn />
          </HeaderLeft>
          <HeaderCenter className="flex items-center justify-center mr-4">
            <HeaderTitle fontWeight="bold">Organizations</HeaderTitle>
          </HeaderCenter>
        </HeaderRow>
      </GradientHeader>
      <ScrollView className="p-4">
        {organizations.map((org, index) => (
          <View
            key={index}
            className="mb-4 p-4 border border-gray-200 rounded-lg"
          >
            <View className="flex-row justify-between items-start">
              <View>
                <Text className="font-bold text-lg">{org.name}</Text>
                <Text className="text-gray-500">{org.branch}</Text>
              </View>
              <Text
                className={`px-2 py-1 rounded-full text-xs ${getStatusStyle(
                  org.status
                )}`}
              >
                {org.status}
              </Text>
            </View>

            <View className="mt-4">
              <Text className="text-gray-500">Earnings</Text>
              <Text className="font-semibold">
                {org.earnings} {org.hours}
              </Text>
            </View>

            {org.extra && (
              <View className="flex-row items-center mt-2 bg-teal-50 p-2 rounded-md">
                <InformationCircleIcon color="teal" size={20} />
                <Text className="text-teal-600 ml-2">{org.extra}</Text>
              </View>
            )}

            <Text className="text-gray-400 mt-4 text-xs">{org.date}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
