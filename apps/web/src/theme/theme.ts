import { createTheme } from '@mui/material/styles';
import { lightColorScheme, darkColorScheme } from './colorSchemes';
import { typography } from './typography';
import { componentOverrides } from './components';

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: 'data-color-scheme',
  },
  colorSchemes: {
    light: lightColorScheme,
    dark: darkColorScheme,
  },
  typography,
  components: componentOverrides,
  shape: {
    borderRadius: 12,
  },
});

export default theme;
