import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
type Props = SvgProps & { color?: string };
const MonthViewIcon = (props: Props) => (
  <Svg width={18} height={18} fill="none" {...props}>
    <Path
      stroke={props.color || "#000"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.4}
      d="M15.75 7.5H2.25m9.75-6v3m-6-3v3m1.875 6L9 9.75v3.75m-.938 0h1.876m-4.088 3h6.3c1.26 0 1.89 0 2.371-.245.424-.216.768-.56.984-.983.245-.482.245-1.112.245-2.372V6.6c0-1.26 0-1.89-.245-2.371a2.25 2.25 0 0 0-.984-.984C14.041 3 13.412 3 12.15 3h-6.3c-1.26 0-1.89 0-2.371.245a2.25 2.25 0 0 0-.984.984c-.245.48-.245 1.11-.245 2.371v6.3c0 1.26 0 1.89.245 2.371.216.424.56.768.984.984.48.245 1.11.245 2.371.245Z"
    />
  </Svg>
);
export default MonthViewIcon;
