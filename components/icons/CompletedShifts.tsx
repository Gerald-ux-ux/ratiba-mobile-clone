import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
type Props = SvgProps & { color?: string };
const CompletedShifts = ({ color = "#fff", ...props }: Props) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 8V5l3-3 1 2 2 1-3 3h-3Zm0 0-4 4m10 0c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m5 10a5 5 0 1 1-5-5"
    />
  </Svg>
);
export default CompletedShifts;
