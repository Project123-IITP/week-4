import { useCallback, useState } from 'react';
import { validateFile } from '../utils/validation';

/**
 * useFileUpload
 * -----------------------------------------------------------------------
 * Encapsulates all state and handlers needed for a drag-and-drop file
 * upload field: the selected file, drag-active visual state, and the
 * validation error (wrong type / too large).
 * -----------------------------------------------------------------------
 * @param {File|null} initialFile
 */
export function useFileUpload(initialFile = null) {
  const [file, setFile] = useState(initialFile);
  const [error, setError] = useState('');
  const [isDragActive, setIsDragActive] = useState(false);

  const acceptFile = useCallback((candidateFile) => {
    const validationError = validateFile(candidateFile);
    if (validationError) {
      setError(validationError);
      setFile(null);
      return;
    }
    setError('');
    setFile(candidateFile);
  }, []);

  const handleInputChange = useCallback(
    (event) => {
      const selected = event.target.files?.[0];
      if (selected) acceptFile(selected);
    },
    [acceptFile]
  );

  const handleDrop = useCallback(
    (event) => {
      event.preventDefault();
      setIsDragActive(false);
      const dropped = event.dataTransfer.files?.[0];
      if (dropped) acceptFile(dropped);
    },
    [acceptFile]
  );

  const handleDragOver = useCallback((event) => {
    event.preventDefault();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((event) => {
    event.preventDefault();
    setIsDragActive(false);
  }, []);

  const removeFile = useCallback(() => {
    setFile(null);
    setError('');
  }, []);

  return {
    file,
    error,
    isDragActive,
    handleInputChange,
    handleDrop,
    handleDragOver,
    handleDragLeave,
    removeFile,
    setError,
  };
}
