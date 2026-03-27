import type { ColorSystemOptions } from '@mui/material/styles';
import { lightTokens } from '../tokens';
import { buildPalette } from '../palette';

export const lightColorScheme: ColorSystemOptions = {
  palette: buildPalette(lightTokens),
};
