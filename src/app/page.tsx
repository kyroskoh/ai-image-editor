'use client';

import { useState } from 'react';
import ImageUpload from '@/components/ImageUpload';
import PromptInput from '@/components/PromptInput';
import Image from 'next/image';

interface EditedImageResult {
  editedImage: string;
  prompt: string;
}

export default function Home() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>('');
  const [uploadedFilename, setUploadedFilename] = useState<string>('');
  const [editedImages, setEditedImages] = useState<EditedImageResult[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>('');

  const handleImageUpload = async (file: File, imageUrl: string) => {
    try {
      setError('');
      setUploadedFile(file);
      setUploadedImageUrl(imageUrl);
      
      // Upload file to server
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      const result = await response.json();
      
      if (result.success) {
        setUploadedFilename(result.filename);
      } else {
        throw new Error(result.message || 'Failed to upload image');
      }
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to upload image. Please try again.');
    }
  };

  const handlePromptSubmit = async (prompt: string) => {
    if (!uploadedFilename) {
      setError('Please upload an image first');
      return;
    }

    try {
      setError('');
      setIsProcessing(true);
      
      const response = await fetch('/api/edit-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filename: uploadedFilename,
          prompt: prompt,
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setEditedImages(prev => [
          { editedImage: result.editedImage, prompt: result.prompt },
          ...prev
        ]);
      } else {
        throw new Error(result.message || 'Failed to edit image');
      }
    } catch (err) {
      console.error('Edit error:', err);
      setError('Failed to edit image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Image Editor
          </h1>
          <p className="text-lg text-gray-600">
            Upload an image and describe how you want to edit it with AI
          </p>
          <div className="mt-4 inline-flex items-center px-4 py-2 bg-blue-100 rounded-full">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm text-blue-800 font-medium">Powered by Nano Banana Model</span>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-100 border border-red-200 rounded-lg">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        {/* Main Content */}
        <div className="space-y-8">
          {/* Image Upload */}
          <ImageUpload
            onImageUpload={handleImageUpload}
            onError={setError}
            uploadedImage={uploadedImageUrl}
          />

          {/* Prompt Input */}
          <PromptInput
            onSubmit={handlePromptSubmit}
            isProcessing={isProcessing}
            disabled={!uploadedFile}
          />

          {/* Edited Images */}
          {editedImages.length > 0 && (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Edited Images
              </h2>
              <div className="grid gap-8">
                {editedImages.map((result, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <div className="p-4 border-b border-gray-200">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Prompt:</span> {result.prompt}
                      </p>
                    </div>
                    <div className="p-4">
                      <div className="relative rounded-lg overflow-hidden">
                        <Image
                          src={result.editedImage}
                          alt={`Edited with: ${result.prompt}`}
                          width={800}
                          height={600}
                          className="w-full h-auto object-contain"
                        />
                      </div>
                      <div className="mt-4 flex justify-end space-x-2">
                        <a
                          href={result.editedImage}
                          download
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                          Download
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500">
            Built with Next.js, Tailwind CSS, and AI-powered image editing
          </p>
        </div>
      </div>
    </div>
  );
}
