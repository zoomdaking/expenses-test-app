import React, { FC } from 'react';
import Svg, { Path } from 'react-native-svg';

interface IProps {
  color?: string;
}

const ArrowLeftSvg: FC<IProps> = ({ color = '#FFFFFF' }) => (
  <Svg width="9" height="14" viewBox="0 0 9 14" fill="none">
    <Path
      strokeWidth="2"
      d="M7.41421 0.707108L1.41421 6.70711L7.41421 12.7071"
      stroke={color}
    />
  </Svg>
);

export default ArrowLeftSvg;
