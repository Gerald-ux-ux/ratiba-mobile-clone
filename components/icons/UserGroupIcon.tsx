import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
type Props = SvgProps & { color?: string };
const UserGroupIcon = ({ color = "#fff", ...props }: Props) => (
  <Svg width={12} height={12} fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11 10.5v-1a2 2 0 0 0-1.5-1.937M7.75 1.645a2 2 0 0 1 0 3.71M8.5 10.5c0-.932 0-1.398-.152-1.765a2 2 0 0 0-1.083-1.083C6.898 7.5 6.432 7.5 5.5 7.5H4c-.932 0-1.398 0-1.765.152a2 2 0 0 0-1.083 1.083C1 9.102 1 9.568 1 10.5m5.75-7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"
    />
  </Svg>
);
export default UserGroupIcon;
