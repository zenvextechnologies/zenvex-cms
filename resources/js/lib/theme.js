import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  fonts: {
    heading: `'Inter', sans-serif`,
    body: `'Inter', sans-serif`,
  },
  colors: {
    brand: {
      primary: '#C6FF00',
      'on-primary': '#000000',
      'primary-container': '#E4FF8A',
      'on-primary-container': '#1D1F00',
      secondary: '#ABAEB0',
      'on-secondary': '#000000',
      'secondary-container': '#D1D3D4',
      'on-secondary-container': '#191C1D',
      surface: '#F8F9FA',
      'on-surface': '#191C1D',
      'on-surface-variant': '#40484B',
      'surface-container-low': '#F0F1F2',
      'surface-container-high': '#E2E2E3',
      'surface-container-highest': '#DDE2E3',
      'surface-variant': '#DBE4E6',
      background: '#F8F9FA',
    },
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: 'xl',
      },
    },
  },
});

export default theme;
