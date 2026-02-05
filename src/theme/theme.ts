import { Platform } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

const colors = {
    primary: '#FF9B00',
    secondary: '#FFE100',
    tertiary: '#FFC900',
    quaternary: '#EBE389',

    white: '#fff',
    black: '#222',
    error: '#E7002A',
    success: '#3EC55F',
    warning: '#FECB2F',
    info: '#157EFB',
    neutral100: '#131218',
    neutral50: '#53526A',
    neutral10: '#E8E7FF',
};

const theme = {
    colors,
    fontSizes: {
        xxl: moderateScale(32),
        xl: moderateScale(28),
        lg: moderateScale(24),
        md: moderateScale(20),
        body: moderateScale(17),
        sm: moderateScale(14),
        xs: moderateScale(12),
        xxs: moderateScale(10),
    },
    spacing: {
        none: 0,
        xxs: moderateScale(4),
        xs: moderateScale(8),
        sm: moderateScale(10),
        md: moderateScale(12),
        lg: moderateScale(16),
        xl: moderateScale(20),
        xxl: moderateScale(24),
        xxxl: moderateScale(28),
    },
    fonts: {
        main: Platform.select({
            ios: 'System', // San Francisco
            android: 'Roboto',
            default: 'sans-serif',
        }),
    },
    borderRadius: {
        none: 0,
        sm: moderateScale(4),
        md: moderateScale(8),
        lg: moderateScale(12),
        xl: moderateScale(16),
        round: moderateScale(1000), // For pill shapes
    },
};

export default theme;
