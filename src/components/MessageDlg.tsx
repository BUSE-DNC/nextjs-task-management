'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, closeDialog } from '../store/store';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';

interface MessageDlgProps {
  onConfirm: (key: string, targetId: any) => void;
}

export default function MessageDlg({ onConfirm }: MessageDlgProps) {
  const dispatch = useDispatch();
  const { isOpen, title, message, onConfirmKey, targetId } = useSelector(
    (state: RootState) => state.common.dialog
  );

  const handleClose = () => {
    dispatch(closeDialog());
  };

  const handleConfirm = () => {
    onConfirm(onConfirmKey, targetId);
    dispatch(closeDialog());
  };

  return (
    <Dialog open={isOpen} onClose={handleClose}>
      <DialogTitle>{title || 'Onay Gerekiyor'}</DialogTitle>
      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="inherit">
          Vazgeç
        </Button>
        <Button onClick={handleConfirm} color="error" variant="contained" autoFocus>
          Evet, Sil
        </Button>
      </DialogActions>
    </Dialog>
  );
}