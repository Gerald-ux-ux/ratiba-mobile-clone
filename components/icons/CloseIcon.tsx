import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';
type Props = {
  color?: string;
};
const SvgComponent = (props: Props & SvgProps) => (
  <Svg width={28} height={28} fill="none" {...props}>
    <Path
      stroke={props.color || '#16ACA1'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 7 7 21M7 7l14 14"
    />
  </Svg>
);
export default SvgComponent;
