import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';
const SvgComponent = (props: SvgProps) => (
  <Svg width={81} height={82} fill="none" {...props}>
    <Path
      fill="#107E76"
      d="M40.5 79.334c21.17 0 38.333-17.163 38.333-38.334 0-21.17-17.163-38.333-38.334-38.333C19.33 2.667 2.166 19.829 2.166 41s17.162 38.334 38.333 38.334Z"
    />
    <Path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={4}
      d="m23.25 41 11.5 11.5 23-23M78.832 41c0 21.171-17.163 38.334-38.334 38.334C19.33 79.334 2.166 62.17 2.166 41c0-21.17 17.162-38.333 38.333-38.333S78.833 19.829 78.833 41Z"
    />
  </Svg>
);
export default SvgComponent;
