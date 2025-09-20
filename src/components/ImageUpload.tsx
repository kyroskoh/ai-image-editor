'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';

interface ImageUploadProps {
  onImageUpload: (file: File, imageUrl: string) => void;
  onError?: (error: string) => void;
  uploadedImage?: string;
}

// Constants matching the server-side validation
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

export default function ImageUpload({ onImageUpload, onError, uploadedImage }: ImageUploadProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [dragError, setDragError] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`;
    }
    
    if (file.size === 0) {
      return 'File appears to be empty';
    }

    // Check file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return `File type not supported. Please use: ${ALLOWED_EXTENSIONS.join(', ')}`;
    }

    // Check file extension
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
      return `Invalid file extension. Please use: ${ALLOWED_EXTENSIONS.join(', ')}`;
    }

    return null;
  };

  const onDrop = useCallback(async (acceptedFiles: File[], rejectedFiles: any[]) => {
    setDragError('');
    setIsUploading(true);
    
    try {
      // Handle rejected files
      if (rejectedFiles.length > 0) {
        const error = rejectedFiles[0].errors[0]?.message || 'File rejected';
        setDragError(error);
        onError?.(error);
        return;
      }

      const file = acceptedFiles[0];
      if (file) {
        // Additional validation
        const validationError = validateFile(file);
        if (validationError) {
          setDragError(validationError);
          onError?.(validationError);
          return;
        }

        // Simulate processing time for better UX
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const imageUrl = URL.createObjectURL(file);
        onImageUpload(file, imageUrl);
      }
    } finally {
      setIsUploading(false);
    }
  }, [onImageUpload, onError]);

  const { getRootProps, getInputProps, isDragActive: dropzoneIsDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    multiple: false,
    maxSize: MAX_FILE_SIZE,
    onDragEnter: () => {
      setIsDragActive(true);
      setDragError('');
    },
    onDragLeave: () => setIsDragActive(false),
  });

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!uploadedImage ? (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-300 ${
            isUploading
              ? 'border-green-500 bg-green-50 scale-105'
              : dropzoneIsDragActive || isDragActive
              ? 'border-blue-500 bg-blue-50 scale-105'
              : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
          } ${isUploading ? 'pointer-events-none' : ''}`}
        >
          <input {...getInputProps()} />
          <div className="space-y-4">
            {isUploading ? (
              <div className="flex justify-center">
                <svg className="animate-spin h-12 w-12 text-green-500" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              </div>
            ) : (
              <svg
                className={`mx-auto h-12 w-12 transition-colors ${
                  dropzoneIsDragActive || isDragActive ? 'text-blue-500' : 'text-gray-400'
                }`}
                stroke="currentColor"
                fill="none"
                viewBox="0 0 48 48"
              >
                <path
                  d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            <div>
              <p className="text-lg font-medium text-gray-900">
                {isUploading
                  ? 'Uploading image...'
                  : dropzoneIsDragActive
                  ? 'Drop the image here'
                  : 'Upload an image'}
              </p>
              <p className="text-sm text-gray-500">
                {isUploading
                  ? 'Please wait while we process your image'
                  : 'Drag and drop an image file, or click to select'}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Supports: JPEG, PNG, GIF, WebP (max 10MB)
              </p>
              {dragError && (
                <div className="mt-3 p-3 bg-red-100 border border-red-200 rounded-lg">
                  <p className="text-red-800 text-sm">{dragError}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="relative">
          <div className="rounded-lg overflow-hidden shadow-lg">
            <Image
              src={uploadedImage}
              alt="Uploaded image"
              width={800}
              height={600}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
          <button
            onClick={() => window.location.reload()}
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-colors"
            title="Remove image"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}