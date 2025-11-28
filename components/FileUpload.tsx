"use client";

import { ChangeEvent } from "react";

type FileUploadProps = {
  files: File[];
  onFilesChange: (files: File[]) => void;
  accept?: string;
};

export function FileUpload({ files, onFilesChange, accept }: FileUploadProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextFiles = event.target.files ? Array.from(event.target.files) : [];
    onFilesChange(nextFiles);
  };

  return (
    <div className="space-y-2 rounded-lg border border-dashed border-slate-300 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-800">Upload files</p>
        <input
          type="file"
          multiple
          accept={accept}
          onChange={handleChange}
          className="text-sm"
        />
      </div>

      {files.length > 0 ? (
        <ul className="space-y-1 text-sm text-slate-600">
          {files.map((file) => (
            <li key={file.name} className="flex items-center justify-between">
              <span className="truncate">{file.name}</span>
              <span className="text-xs text-slate-400">
                {(file.size / 1024).toFixed(1)} KB
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500">
          You can attach multiple files (PDF, images, docs, etc.).
        </p>
      )}
    </div>
  );
}

