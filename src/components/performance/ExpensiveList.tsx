'use client';

import React from 'react';
import { Paper, Typography, Button, List, ListItem, ListItemText } from '@mui/material';

interface ExpensiveListProps {
  items: string[];
  onAddItem: () => void;
}

// React.memo ile sarmalayarak gereksiz re-render'ı önlüyoruz
const ExpensiveList = React.memo(({ items, onAddItem }: ExpensiveListProps) => {
  // Bileşenin kaç kez render edildiğini terminal/konsolda takip etmek için
  console.log('🔴 [ExpensiveList] Render Edildi!');

  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
      <Typography variant="h6" gutterBottom color="primary" sx={{ fontWeight: 'bold' }}>
        {'MGL (Heavy) Liste Bileşeni (React.memo Uyumlu)'}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {'Bu bileşen "React.memo" ile korunmaktadır. Parent state değişse bile props değişmedikçe re-render olmaz.'}
      </Typography>

      <Button variant="contained" color="primary" onClick={onAddItem} sx={{ mb: 2 }}>
        {'Eleman Ekle (useCallback Testi)'}
      </Button>

      {/* ✅ 'density="compact"' yerine MUI standardı olan 'dense' kullanıldı */}
      <List dense sx={{ bgcolor: 'background.paper', borderRadius: 1 }}>
        {items.map((item, index) => (
          <ListItem key={`${item}-${index}`} divider>
            <ListItemText primary={item} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
});

ExpensiveList.displayName = 'ExpensiveList';

export default ExpensiveList;