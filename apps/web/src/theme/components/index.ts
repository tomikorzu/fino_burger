import type { Components, Theme } from '@mui/material/styles';
import { MuiButtonOverrides } from './MuiButton';
import { MuiCard } from './MuiCard';
import { MuiAppBar } from './MuiAppBar';
import { MuiChip } from './MuiChip';
import { MuiTextField, MuiOutlinedInput, MuiInputLabel } from './MuiTextField';
import { MuiDialog } from './MuiDialog';
import { MuiTypography } from './MuiTypography';
import { MuiDivider } from './MuiDivider';
import { MuiAlert } from './MuiAlert';
import { MuiIconButton } from './MuiIconButton';
import { MuiTooltip } from './MuiTooltip';

export const componentOverrides: Components<Theme> = {
  MuiButton: MuiButtonOverrides,
  MuiCard,
  MuiAppBar,
  MuiChip,
  MuiTextField,
  MuiOutlinedInput,
  MuiInputLabel,
  MuiDialog,
  MuiTypography,
  MuiDivider,
  MuiAlert,
  MuiIconButton,
  MuiTooltip,
};
