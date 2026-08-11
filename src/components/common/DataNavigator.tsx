'use client';

import React from 'react';
import { Paper, Stack, Typography, IconButton, Button } from '@mui/material';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import SkipNextIcon from '@mui/icons-material/SkipNext';

interface DataNavigatorProps {
  currentIndex: number;
  totalCount: number;
  onIndexChange: (newIndex: number) => void;
  pageSize?: number;
}

export function DataNavigator({
  currentIndex,
  totalCount,
  onIndexChange,
  pageSize = 1,
}: DataNavigatorProps) {
  const maxIndex = Math.max(0, Math.ceil(totalCount / pageSize) - 1);

  const handleFirst = () => onIndexChange(0);
  const handlePrev = () => onIndexChange(Math.max(0, currentIndex - 1));
  const handleNext = () => onIndexChange(Math.min(maxIndex, currentIndex + 1));
  const handleLast = () => onIndexChange(maxIndex);

  return (
    <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
      <Stack
        direction="row"
        spacing={2}
        sx={{ justifyContent: 'space-between', alignItems: 'center' }}
      >
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'bold' }}>
          {`Toplam ${totalCount} Kayıttan ${currentIndex + 1}. Gösteriliyor`}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <IconButton onClick={handleFirst} disabled={currentIndex === 0} size="small">
            <SkipPreviousIcon />
          </IconButton>
          <IconButton onClick={handlePrev} disabled={currentIndex === 0} size="small">
            <NavigateBeforeIcon />
          </IconButton>

          <Button variant="outlined" size="small" disabled sx={{ minWidth: 40, color: 'text.primary' }}>
            {`${currentIndex + 1} / ${maxIndex + 1}`}
          </Button>

          <IconButton onClick={handleNext} disabled={currentIndex >= maxIndex} size="small">
            <NavigateNextIcon />
          </IconButton>
          <IconButton onClick={handleLast} disabled={currentIndex >= maxIndex} size="small">
            <SkipNextIcon />
          </IconButton>
        </Stack>
      </Stack>
    </Paper>
  );
}