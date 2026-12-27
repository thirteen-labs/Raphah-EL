import Svg, { Path } from 'react-native-svg';

type SparklineProps = {
  d: string;
  width: number;
  height: number;
  viewBoxWidth: number;
  viewBoxHeight: number;
  color: string;
  strokeWidth?: number;
};

export function Sparkline({
  d,
  width,
  height,
  viewBoxWidth,
  viewBoxHeight,
  color,
  strokeWidth = 1.8,
}: SparklineProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      fill="none">
      <Path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
