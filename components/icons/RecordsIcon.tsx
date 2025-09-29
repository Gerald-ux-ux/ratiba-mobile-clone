import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
type Props = SvgProps & { color?: string };
const MyRecordsIcon = (props: Props) => (
  <Svg width={18} height={18} fill="none" {...props}>
    <Path
      stroke={props.color || "#000"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.4}
      d="M15 5.25V5.1c0-1.26 0-1.89-.245-2.371a2.25 2.25 0 0 0-.984-.984c-.48-.245-1.11-.245-2.371-.245H6.6c-1.26 0-1.89 0-2.371.245a2.25 2.25 0 0 0-.984.984C3 3.209 3 3.839 3 5.1v7.8c0 1.26 0 1.89.245 2.371.216.424.56.768.984.984.48.245 1.11.245 2.371.245h2.775m0-8.25H6m2.625 3H6m6-6H6m7.5 8.25V9.375a1.125 1.125 0 0 1 2.25 0V13.5a2.25 2.25 0 0 1-4.5 0v-3"
    />
  </Svg>
);
export default MyRecordsIcon;
