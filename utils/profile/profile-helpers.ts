import { formatPhoneNumber } from "../helper";

export interface ProfileInfoData {
  label: string;
  value: string | number | null | undefined;
  formatter?: (value: any) => string;
  isLast?: boolean;
  valueClassName?: string;
}

export function createProfileInfoItems(
  data: ProfileInfoData[]
): ProfileInfoData[] {
  return data.map((item, index) => ({
    ...item,
    isLast: index === data.length - 1,
    value: item.formatter
      ? item.formatter(item.value)
      : String(item.value || ""),
  }));
}

export function createUserProfileInfo(user: any): ProfileInfoData[] {
  return createProfileInfoItems([
    {
      label: "Phone number",
      value: user?.phone_number,
      formatter: formatPhoneNumber,
      valueClassName: "text-lg mt-1",
    },
    {
      label: "Email address",
      value: user?.email,
    },
    {
      label: "Gender",
      value: "Male", // This could come from user data
    },
  ]);
}
