import React, { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, FileText, Trash2, Upload } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface FileUploadButtonProps {
  authToken: string;
  accept: string;
  label: string;
  uploadEndpoint?: string;
  uploadedUrl?: string;
  previewAlt?: string;
  onUploaded: (url: string) => void;
  onRemove?: () => void;
  disabled?: boolean;
}

export function FileUploadButton({
  authToken,
  accept,
  label,
  uploadEndpoint = '/api/admin/upload',
  uploadedUrl,
  previewAlt = 'Preview dokumen upload',
  onUploaded,
  onRemove,
  disabled = false,
}: FileUploadButtonProps) {
  const { t } = useApp();
  const [uploading, setUploading] = useState(false);
  const [justUploaded, setJustUploaded] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    if (!uploadedUrl) {
      setJustUploaded(false);
    }
  }, [uploadedUrl]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setJustUploaded(false);
    setUploadError('');
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch(uploadEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            filename: file.name,
            dataUrl: reader.result,
          }),
        });
        const json = await res.json();
        if (res.ok && json.url) {
          onUploaded(json.url);
          setJustUploaded(true);
        } else {
          setUploadError(json.error || t('portal.upload_fail'));
        }
      } catch {
        setUploadError(t('portal.upload_fail'));
      } finally {
        setUploading(false);
        e.target.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  const isPdf = Boolean(uploadedUrl && uploadedUrl.toLowerCase().endsWith('.pdf'));

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <label
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-xl whitespace-nowrap shrink-0 transition-colors ${
            disabled
              ? 'text-slate-400 bg-slate-100 cursor-not-allowed opacity-60'
              : 'text-[#123B67] bg-slate-100 hover:bg-slate-200 cursor-pointer'
          }`}
        >
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{uploading ? t('portal.upload_uploading') : label}</span>
          <input type="file" accept={accept} disabled={disabled} onChange={handleChange} className="sr-only" />
        </label>

        {uploadedUrl && onRemove && (
          <button
            type="button"
            onClick={() => {
              setJustUploaded(false);
              onRemove();
            }}
            className="inline-flex items-center gap-1 px-2.5 py-2 min-h-[40px] rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('portal.preview_remove')}</span>
          </button>
        )}
      </div>

      {uploadError && (
        <p role="alert" className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
          {uploadError}
        </p>
      )}

      {uploadedUrl && (
        <div
          role={justUploaded ? 'status' : undefined}
          data-testid="upload-preview-card"
          className="flex items-center gap-3 p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 max-w-full"
        >
          {isPdf ? (
            <a
              href={uploadedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 rounded-lg bg-white border border-emerald-200 flex flex-col items-center justify-center text-[#123B67] shrink-0"
            >
              <FileText className="w-5 h-5 text-[#1687C9]" aria-hidden="true" />
              <span className="text-[10px] font-mono font-bold mt-0.5">PDF</span>
            </a>
          ) : (
            <a
              href={uploadedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 block rounded-lg overflow-hidden border border-emerald-200 bg-white"
            >
              <img
                src={uploadedUrl}
                alt={previewAlt}
                referrerPolicy="no-referrer"
                className="w-16 h-16 object-cover block"
              />
            </a>
          )}

          <div className="min-w-0 flex-1 space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span className="break-words">
                {justUploaded ? t('portal.upload_done_notif') : label}
              </span>
            </p>
            <div>
              <a
                href={uploadedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1687C9] hover:text-[#123B67] underline underline-offset-2"
              >
                <span>{t('portal.preview_open')}</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
