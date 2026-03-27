import type { ColorSystemOptions } from '@mui/material/styles';
import { darkTokens } from '../tokens';
import { buildPalette } from '../palette';

export const darkColorScheme: ColorSystemOptions = {
  palette: buildPalette(darkTokens),
};
