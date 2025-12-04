import React, { FC } from 'react';
import Svg, { Path } from 'react-native-svg';

interface IProps {
  color?: string;
}

const ArrowRightSvg: FC<IProps> = ({ color='#FFFFFF' }) => (
  <Svg width="6" height="10" viewBox="0 0 5 10" fill="none">
    <Path
      strokeWidth="1.5"
      d="M0.530334 0.530327L4.53033 4.53033L0.530334 8.53033"
      stroke={color}
    />
  </Svg>
);

export default ArrowRightSvg;
