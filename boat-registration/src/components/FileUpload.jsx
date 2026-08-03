import { useRef } from 'react';

/**
 * FileUpload
 * -----------------------------------------------------------------------
 * Drag-and-drop + browse-button file input for the insurance document.
 * All state (selected file, drag-active flag, validation error) is owned
 * by the parent via the useFileUpload hook - this component is presentational.
 * -----------------------------------------------------------------------
 */
export default function FileUpload({
  id,
  label,
  file,
  error,
  isDragActive,
  onInputChange,
  onDrop,
  onDragOver,
  onDragLeave,
  onRemove,
  required = false,
}) {
  const inputRef = useRef(null);

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleKeyActivate = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      inputRef.current?.click();
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span id={`${id}-label`} className="text-sm font-medium text-ink-800">
        {label}
        {required && (
          <span className="text-danger" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </span>

      {!file ? (
        <div
          role="button"
          tabIndex={0}
          aria-labelledby={`${id}-label`}
          aria-describedby={error ? `${id}-error` : `${id}-helper`}
          onClick={() => inputRef.current?.click()}
          onKeyDown={handleKeyActivate}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
            isDragActive ? 'border-ink-700 bg-slate-50' : 'border-slate-300 bg-white hover:bg-slate-50'
          } ${error ? 'border-danger' : ''}`}
        >
          <svg
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-slate-400"
          >
            <path d="M12 16V4m0 0L7 9m5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="text-sm font-medium text-ink-900">
            Drag and drop your file here, or <span className="underline">browse</span>
          </p>
          <p id={`${id}-helper`} className="text-xs text-slate-400">
            Accepted formats: PDF, PNG, JPG, JPEG · Max size 5MB
          </p>
          <input
            ref={inputRef}
            id={id}
            name={id}
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
            onChange={onInputChange}
            className="visually-hidden"
          />
        </div>
      ) : (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-ink-800"
            >
              {file.name.split('.').pop().toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink-950">{file.name}</p>
              <p className="text-xs text-slate-500">{formatSize(file.size)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove file ${file.name}`}
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium text-danger hover:bg-dangerSoft"
          >
            Remove
          </button>
        </div>
      )}

      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
