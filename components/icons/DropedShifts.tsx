import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
type Props = SvgProps & { color?: string };

const DropedShifts = ({ color = "#fff", ...props }: Props) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="m8 12 4 4m0 0 4-4m-4 4V8m10 4c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Z"
    />
  </Svg>
);
export default DropedShifts;
