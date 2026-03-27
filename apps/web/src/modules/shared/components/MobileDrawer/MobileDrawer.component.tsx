'use client';

import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUIStore } from '../../stores/useUIStore.store';
import { NAV_ITEMS } from '../../constants/navigation.constants';
import { Logo } from '../Logo/Logo.component';

export function MobileDrawer() {
  const pathname = usePathname();
  const drawerOpen = useUIStore((s) => s.drawerOpen);
  const setDrawerOpen = useUIStore((s) => s.setDrawerOpen);

  const handleClose = () => setDrawerOpen(false);

  return (
    <Drawer
      anchor="right"
      open={drawerOpen}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: '80%',
          maxWidth: 320,
          backgroundColor: 'surface.container.enabled',
          p: 2,
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Logo size="sm" />
        <IconButton onClick={handleClose} aria-label="Cerrar menu">
          <CloseIcon />
        </IconButton>
      </Box>

      <List>
        {NAV_ITEMS.map((item) => (
          <ListItem key={item.href} disablePadding>
            <ListItemButton
              component={Link}
              href={item.href}
              onClick={handleClose}
              selected={pathname === item.href}
              sx={{
                borderRadius: 1.5,
                mb: 0.5,
                '&.Mui-selected': {
                  backgroundColor: 'surface.neutral.primary',
                  color: 'brand.primary.enabled',
                  '&:hover': {
                    backgroundColor: 'surface.container.low',
                  },
                },
              }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: pathname === item.href ? 700 : 500,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}
