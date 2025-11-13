'use client';
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';
import { ColorModeContext } from './ThemeRegistry';
import { HiMiniMoon } from "react-icons/hi2";
import { FiSun } from "react-icons/fi";

export default function ThemeToggleButton() {
  const theme = useTheme();
  const colorMode = React.useContext(ColorModeContext);

  const isDark = theme.palette.mode === 'dark';

  return (
    <Button
    className='text-wxl'
      onClick={colorMode.toggleColorMode}

      startIcon={isDark ? 'Light' : 'Dark'}
      disableElevation
      sx={{ textTransform: 'none', fontSize: '16px'}}
    >
     {isDark ? <HiMiniMoon /> : <FiSun />}
    </Button>
  );
}
