import { Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const guidelineBaseWidth = 360;

const horizontalScale = (size: number): number =>
  (screenWidth / guidelineBaseWidth) * size;

const moderateScale = (size: number, factor = 0.5): number =>
  size + (horizontalScale(size) - size) * factor;

export {
  horizontalScale,
  moderateScale,
  screenHeight,
  screenWidth
};

