'use client';

import { useRef, useLayoutEffect } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { gsap } from 'gsap';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useScrollDirection } from '../../hooks/useScrollDirection.hook';
import { useUIStore } from '../../stores/useUIStore.store';
import { NAV_ITEMS } from '../../constants/navigation.constants';
import { Logo } from '../Logo/Logo.component';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle.component';
import { MobileDrawer } from '../MobileDrawer/MobileDrawer.component';
import { TopBar } from '../TopBar/TopBar.component';

const TOPBAR_HEIGHT = 36;
const HEADER_HEIGHT = 64;

export function Header() {
  const pathname = usePathname();
  const scrollDirection = useScrollDirection();
  const toggleDrawer = useUIStore((s) => s.toggleDrawer);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const topBar = topBarRef.current;
    const header = headerRef.current;
    if (!wrapper || !topBar || !header) return;

    if (scrollDirection === 'down') {
      // Scroll down: hide both TopBar and Header
      gsap.to(wrapper, {
        y: -(TOPBAR_HEIGHT + HEADER_HEIGHT),
        duration: 0.35,
        ease: 'power2.inOut',
      });
    } else if (scrollDirection === 'up') {
      // Scroll up: hide TopBar, show Header
      gsap.to(wrapper, {
        y: -TOPBAR_HEIGHT,
        duration: 0.35,
        ease: 'power2.inOut',
      });
    } else {
      // At top: show both
      gsap.to(wrapper, {
        y: 0,
        duration: 0.35,
        ease: 'power2.inOut',
      });
    }
  }, [scrollDirection]);

  return (
    <>
      <Stack
        ref={wrapperRef}
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
        }}
      >
        {/* TopBar */}
        <Stack ref={topBarRef}>
          <TopBar />
        </Stack>

        {/* Header / AppBar */}
        <AppBar
          ref={headerRef}
          position="static"
          elevation={0}
          sx={{
            backgroundColor: (theme) =>
              theme.palette.mode === 'dark'
                ? 'rgba(18, 18, 18, 0.75)'
                : 'rgba(255, 255, 255, 0.75)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid',
            borderColor: 'border.light',
          }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ minHeight: HEADER_HEIGHT }}>
              {/* Left: Logo */}
              <Logo />

              {/* Center: Desktop Navigation */}
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="center"
                spacing={0.5}
                sx={{
                  display: { xs: 'none', md: 'flex' },
                  flex: 1,
                  mx: 4,
                }}
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Button
                      key={item.href}
                      component={Link}
                      href={item.href}
                      sx={{
                        color: isActive ? 'navigation.text.current' : 'navigation.text.default',
                        fontWeight: isActive ? 700 : 500,
                        fontSize: '0.875rem',
                        textTransform: 'none',
                        px: 1.5,
                        position: 'relative',
                        overflow: 'hidden',
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          bottom: 6,
                          left: 0,
                          width: '100%',
                          height: 2,
                          backgroundColor: 'navigation.icon.current',
                          borderRadius: 1,
                          transform: isActive ? 'translateX(0%)' : 'translateX(-101%)',
                          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        },
                        '&:hover::after': {
                          transform: 'translateX(0%)',
                        },
                        '&:hover': {
                          color: 'navigation.text.current',
                          backgroundColor: 'transparent',
                        },
                      }}
                    >
                      {item.label}
                    </Button>
                  );
                })}
              </Stack>

              {/* Right: ThemeToggle + CTA (desktop) */}
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ display: { xs: 'none', md: 'flex' } }}
              >
                <ThemeToggle />
                <Button
                  component={Link}
                  href="/reservations"
                  variant="contained"
                  size="small"
                  sx={{
                    backgroundColor: 'brand.primary.enabled',
                    color: 'buttons.contained.primary.text.enabled',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: 2,
                    px: 2.5,
                    '&:hover': {
                      backgroundColor: 'brand.primary.hovered',
                    },
                  }}
                >
                  Reservar
                </Button>
              </Stack>

              {/* Mobile: ThemeToggle + Hamburger */}
              <Stack
                direction="row"
                alignItems="center"
                spacing={0.5}
                sx={{ display: { xs: 'flex', md: 'none' }, ml: 'auto' }}
              >
                <ThemeToggle />
                <IconButton
                  onClick={toggleDrawer}
                  aria-label="Abrir menu"
                  sx={{ color: 'icons.primary' }}
                >
                  <MenuIcon />
                </IconButton>
              </Stack>
            </Toolbar>
          </Container>
        </AppBar>
      </Stack>

      {/* Spacer to offset fixed header */}
      <Stack sx={{ height: TOPBAR_HEIGHT + HEADER_HEIGHT }} />

      <MobileDrawer />
    </>
  );
}
