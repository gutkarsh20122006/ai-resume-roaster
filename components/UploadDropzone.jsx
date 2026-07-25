import { useCallback, useState } from 'react'
import { Upload, FileText, X } from 'lucide-react'
import clsx from 'clsx'

const UploadDropzone = ({ onFileSelect, disabled, file }) => {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setIsDragging(false)
      const dropped = e.dataTransfer.files[0]
      if (dropped && dropped.type === 'application/pdf') {
        onFileSelect(dropped)
      }
    },
    [onFileSelect]
  )

  const handleInputChange = useCallback(
    (e) => {
      const selected = e.target.files?.[0]
      if (selected) {
        onFileSelect(selected)
      }
    },
    [onFileSelect]
  )

  const clearFile = useCallback(() => {
    onFileSelect(null)
  }, [onFileSelect])

  return (
    <div className="w-full animate-fade-in">
      <label
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={clsx(
          'group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 ease-out sm:p-12',
          isDragging
            ? 'scale-[1.02] border-rose-500 bg-rose-50 shadow-lg'
            : 'border-slate-300 bg-white shadow-sm hover:-translate-y-1 hover:border-rose-400 hover:bg-slate-50 hover:shadow-md',
          disabled && 'cursor-not-allowed opacity-60 hover:translate-y-0 hover:shadow-sm'
        )}
      >
        <input
          type="file"
          accept="application/pdf"
          onChange={handleInputChange}
          disabled={disabled}
          className="hidden"
        />
        <div
          className={clsx(
            'mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 transition-all duration-300 group-hover:scale-110 group-hover:bg-rose-100',
            isDragging && 'scale-110 bg-rose-100'
          )}
        >
          <Upload
            className={clsx(
              'h-7 w-7 text-slate-600 transition-all duration-300 group-hover:text-rose-600',
              isDragging && 'text-rose-600'
            )}
          />
        </div>
        <p className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-slate-800">
          {isDragging ? 'Drop your resume here' : 'Drag & drop your resume PDF'}
        </p>
        <p className="mt-1 text-sm text-slate-500">or click to browse — PDF only, up to 5 MB</p>
      </label>

      {file && (
        <div className="mt-4 flex animate-slide-up items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 transition-transform duration-200">
              <FileText className="h-5 w-5 text-rose-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">{file.name}</p>
              <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
          {!disabled && (
            <button
              onClick={clearFile}
              className="rounded-lg p-2 text-slate-400 transition-all duration-200 hover:rotate-90 hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default UploadDropzone
