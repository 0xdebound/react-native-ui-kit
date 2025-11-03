
const gray0 = '#FFFFFF';
const gray50 = '#F5F5F5';
const gray100 = '#E5E5E5';
const gray200 = '#E0E0E0';
const gray300 = '#B0B0B0';
const gray400 = '#999999';
const gray500 = '#9E9E9E';
const gray600 = '#808080';
const gray700 = '#687076';
const gray800 = '#404040';
const gray900 = '#2D2D2D';
const gray1000 = '#000000';

export const Colors = {
    gray0,
    gray50,
    gray100,
    gray200,
    gray300,
    gray400,
    gray500,
    gray600,
    gray700,
    gray800,
    gray900,
    gray1000,

    primary: gray1000,
    secondary: gray0,

    lightest: gray200,
    lighter: gray300,
    light: gray600,
    dark: gray800,
    darkest: gray1000,

    error: '#FF0000',
}

export const Spacings = {
    xxs: 4,
    xs: 8,
    sm: 12,
    base: 14,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 28,
}

export const Paddings = {
    xs: Spacings.xs,
    sm: Spacings.sm,
    base: Spacings.base,
    md: Spacings.md,
    lg: Spacings.lg,
    xl: Spacings.xl
}

export const Margins = {
    xs: Spacings.xs,
    sm: Spacings.sm,
    base: Spacings.base,
    md: Spacings.md,
    lg: Spacings.lg,
    xl: Spacings.xl
}

export const Animations = {
    tension: {
        sm: 100,
        md: 300,
        base: 300,
        lg: 500,
    },
    friction: {
        sm: 10,
        md: 20,
        base: 20,
        lg: 30,
    },
    duration: {
        sm: 100,
        md: 300,
        base: 300,
        lg: 500,
    },
    scale: {
        sm: 0.99,
        base: 0.95,
        lg: 0.90,
    },
}

export const Texts = {
    fontSize: {
        xs: 8,
        sm: 12,
        md: 16,
        base: 16,
        lg: 24,
        xl: 32,
        xxl: 40
      },
      color: {
        lightest: Colors.lightest,
        lighter: Colors.lighter,
        light: Colors.light,
        base: Colors.light,
        dark: Colors.dark,
        darkest: Colors.darkest,
      },
      fontWeight: {
        lightest: '100' as const,
        lighter: '300' as const,
        light: '400' as const,
        base: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
      },
}

export const Shadows = {
// Small shadow
    sm: {
    shadowColor: Colors.darkest,
    shadowOffset: {
      width: 0,
      height: -1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 4,
  },

  // Medium shadow
  md: {
    shadowColor: Colors.darkest,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },

  // Medium shadow
  base: {
    shadowColor: Colors.darkest,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },

  // Large shadow
  lg: {
    shadowColor: Colors.darkest,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
}

export const Borders = {
    radius: {
        sm: 12,
        md: 18,
        base: 18,
        lg: 24,
        xl: 32,
    },
    thickness: {
        sm: 0.5,
        md: 1,
        base: 1,
        lg: 2,
        xl: 3
    },
    color: {
        lightest: Colors.lightest,
        lighter: Colors.lighter,
        light: Colors.light,
        dark: Colors.dark,
        darkest: Colors.darkest,
        base: Colors.darkest,
    }
}