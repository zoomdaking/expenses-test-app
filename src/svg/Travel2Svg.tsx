import React, { FC } from 'react';
import Svg, { ClipPath, Defs, G, Path, Rect } from 'react-native-svg';

interface IProps {
  color?: string;
}

const Travel2Svg: FC<IProps> = ({ color = '#FE5900' }) => (
  <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <G clipPath="url(#clip0_12965_458)">
      <Path
        opacity="0.2"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0Z"
        fill={color}
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.2534 10.6136L12.5001 12.9001V19.6849C16.8132 18.5748 20.0001 14.6596 20.0001 9.99999C20.0001 7.82301 19.3044 5.80852 18.1233 4.16666H12.9572C10.8638 4.16666 9.16675 5.86367 9.16675 7.95703C9.16675 8.95074 9.557 9.90474 10.2534 10.6136ZM0.138348 11.6667H5.00008C6.84103 11.6667 8.33342 13.1591 8.33342 15V19.8617C4.14591 19.1592 0.840876 15.8542 0.138348 11.6667Z"
        fill={color}
      />
    </G>
    <Defs>
      <ClipPath id="clip0_12965_458">
        <Rect width="20" height="20" fill={color} />
      </ClipPath>
    </Defs>
  </Svg>
);

export default Travel2Svg;
