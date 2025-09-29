import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
type Props = SvgProps & { color?: string };
const SwappedIcon = (props: Props) => (
  <Svg width={18} height={18} fill="none" {...props}>
    <Path
      stroke={props.color || "#000"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.4}
      d="M10.5 1.5s.637.091 3.273 2.727A6.75 6.75 0 0 1 10.5 15.582m0-14.082H15m-4.5 0V6m-3 10.5s-.637-.091-3.273-2.727A6.75 6.75 0 0 1 7.5 2.418m0 14.082H3m4.5 0V12"
    />
  </Svg>
);
export default SwappedIcon;
