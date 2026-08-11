'use client';

import React, { useState } from 'react';
import { Box, TextField, Button } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { useAddCommentMutation } from '@/store/slices/postSlice';

interface AddCommentFormProps {
  postId: number;
  userEmail: string;
  userName?: string; // Gönderilen ad (örn: "Clementine Bauch")
}

export default function AddCommentForm({ postId, userEmail, userName }: AddCommentFormProps) {
  const [body, setBody] = useState('');
  const [addComment, { isLoading }] = useAddCommentMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;

    try {
      await addComment({
        postId,
        email: userEmail,
        name: userName || userEmail,
        body: body.trim(),
      }).unwrap();

      setBody('');
    } catch (err) {
      console.error('Yorum eklenirken hata oluştu:', err);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
      {/* Kullanıcı Adı Inputu */}
      <TextField
        size="small"
        fullWidth
        disabled
        value={userName || ''} // Doğrudan üstten gelen ismi gösterir
        placeholder="Kullanıcı adı"
        variant="outlined"
        sx={{
          '& .MuiOutlinedInput-root': { color: 'text.primary' },
        }}
      />

      {/* Yorum Inputu */}
      <TextField
        multiline
        rows={2}
        fullWidth
        placeholder="Yorumunuzu yazın..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        variant="outlined"
      />

      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          type="submit"
          variant="contained"
          disabled={isLoading || !body.trim()}
          startIcon={<SendIcon />}
          sx={{ fontWeight: 'bold', textTransform: 'none' }}
        >
          {isLoading ? 'Gönderiliyor...' : 'Yorum Yap'}
        </Button>
      </Box>
    </Box>
  );
}