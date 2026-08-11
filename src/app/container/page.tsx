'use client';

import React, { useState, useCallback } from 'react';
import { Container, Typography, Paper, Button, Box, TextField } from '@mui/material';

// React.memo ile sarmallanmış alt bileşen (Gereksiz render'ı önler)
const HeavyChildComponent = React.memo(({ onClick, label }: { onClick: () => void; label: string }) => {
  console.log(` Render Edildi: ChildComponent -> ${label}`);
  return (
    <Paper variant="outlined" sx={{ p: 2, mt: 2, bgcolor: '#1e1e1e' }}>
      <Typography variant="subtitle1">Alt Bileşen (React.memo)</Typography>
      <Typography variant="body2" color="text.secondary">Etiket: {label}</Typography>
      <Button variant="outlined" color="success" size="small" onClick={onClick} sx={{ mt: 1 }}>
        Alt Bileşen Tıklama
      </Button>
    </Paper>
  );
});

HeavyChildComponent.displayName = 'HeavyChildComponent';

export default function ContainerDemoPage() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // useCallback sayesinde parent re-render olsa dahi fonksiyon referansı korunur
  const handleChildClick = useCallback(() => {
    alert('Child bileşenden tetiklendi!');
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        React Performans & Container Demosu
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        `React.memo` ve `useCallback` kullanarak gereksiz re-render'ların önüne geçilmesini inceleyin. (Konsolu kontrol edin)
      </Typography>

      <Paper variant="outlined" sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6">Ana Sayfa State'leri</Typography>
        <Box sx={{ display: 'flex', gap: 2, my: 2, alignItems: 'center' }}>
          <Button variant="contained" onClick={() => setCount((prev) => prev + 1)}>
            Sayacı Artır: {count}
          </Button>
          <TextField
            label="State Değiştir (Re-render Tetikle)"
            size="small"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </Box>

        {/* useCallback ve React.memo sayesinde text veya count değiştiğinde bu component RE-RENDER OLMAZ */}
        <HeavyChildComponent onClick={handleChildClick} label="Optimize Edilmiş Child" />
      </Paper>
    </Container>
  );
}