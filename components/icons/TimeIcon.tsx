import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
type Props = SvgProps & { color?: string };
const TimeIcon = (props: Props) => (
  <Svg width={18} height={18} fill="none" {...props}>
    <Path
      stroke={props.color || "#000"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.4}
      d="m17.025 10.125-1.5-1.5-1.5 1.5M15.75 9a6.75 6.75 0 1 1-.934-3.428M9 5.25V9l2.25 1.5"
    />
  </Svg>
);
export default TimeIcon;
