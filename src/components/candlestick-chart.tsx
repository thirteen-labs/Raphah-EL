import { StyleSheet } from 'react-native';
import Svg, { Line, Rect } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';

type Candle = {
  x: number;
  wickTop: number;
  wickBottom: number;
  bodyY: number;
  bodyHeight: number;
  up: boolean;
};

const CANDLES: Candle[] = [
  { x: 20, wickTop: 88, wickBottom: 124, bodyY: 96, bodyHeight: 20, up: true },
  { x: 46, wickTop: 76, wickBottom: 114, bodyY: 84, bodyHeight: 18, up: true },
  { x: 72, wickTop: 82, wickBottom: 112, bodyY: 88, bodyHeight: 16, up: false },
  { x: 98, wickTop: 68, wickBottom: 104, bodyY: 74, bodyHeight: 22, up: true },
  { x: 124, wickTop: 54, wickBottom: 90, bodyY: 62, bodyHeight: 18, up: true },
  { x: 150, wickTop: 60, wickBottom: 96, bodyY: 66, bodyHeight: 20, up: false },
  { x: 176, wickTop: 48, wickBottom: 84, bodyY: 54, bodyHeight: 22, up: true },
  { x: 202, wickTop: 36, wickBottom: 72, bodyY: 42, bodyHeight: 20, up: true },
  { x: 228, wickTop: 42, wickBottom: 70, bodyY: 46, bodyHeight: 14, up: false },
  { x: 254, wickTop: 26, wickBottom: 62, bodyY: 34, bodyHeight: 18, up: true },
  { x: 280, wickTop: 18, wickBottom: 52, bodyY: 24, bodyHeight: 18, up: true },
  { x: 306, wickTop: 12, wickBottom: 44, bodyY: 18, bodyHeight: 16, up: true },
];

const REFERENCE_LINES = [28, 70, 112];

export function CandlestickChart() {
  const palette = useTheme();
  return (
    <Svg
      width="100%"
      height={160}
      viewBox="0 0 320 140"
      fill="none"
      accessibilityLabel="BTC USD candlestick price chart">
      {REFERENCE_LINES.map((y) => (
        <Line
          key={y}
          x1={0}
          y1={y}
          x2={320}
          y2={y}
          stroke={palette.cardBorder}
          strokeDasharray="3 3"
          strokeWidth={1}
        />
      ))}
      {CANDLES.map((candle) => {
        const color = candle.up ? palette.positive : palette.negative;
        return [
          <Line
            key={`wick-${candle.x}`}
            x1={candle.x}
            y1={candle.wickTop}
            x2={candle.x}
            y2={candle.wickBottom}
            stroke={color}
            strokeWidth={1.5}
          />,
          <Rect
            key={`body-${candle.x}`}
            x={candle.x - 5}
            y={candle.bodyY}
            width={10}
            height={candle.bodyHeight}
            rx={1.5}
            fill={color}
          />,
        ];
      })}
    </Svg>
  );
}

export const chartStyles = StyleSheet.create({
  container: {
    borderRadius: 8,
    padding: 8,
  },
});
