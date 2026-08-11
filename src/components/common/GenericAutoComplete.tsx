'use client';

import React from 'react';
import { Autocomplete, TextField } from '@mui/material';

interface GenericAutoCompleteProps<T> {
  options: T[];
  getOptionLabel: (option: T) => string;
  value: T | null;
  onChange: (value: T | null) => void;
  label: string;
  loading?: boolean;
  disabled?: boolean;
}

export function GenericAutoComplete<T>({
  options,
  getOptionLabel,
  value,
  onChange,
  label,
  loading = false,
  disabled = false,
}: GenericAutoCompleteProps<T>) {
  return (
    <Autocomplete
      options={options}
      getOptionLabel={getOptionLabel}
      value={value}
      onChange={(_, newValue) => onChange(newValue)}
      loading={loading}
      disabled={disabled}
      isOptionEqualToValue={(option, val) =>
        getOptionLabel(option) === getOptionLabel(val)
      }
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          variant="outlined"
          size="small"
        />
      )}
    />
  );
}