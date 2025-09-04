import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

export function ImageUploader({ onImageUpload, className }) {
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setIsUploading(true);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    // Simulate upload process
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock upload success
      const uploadedImage = {
        id: `img_${Date.now()}`,
        url: reader.result,
        filename: file.name,
        size: file.size,
        uploadTimestamp: new Date().toISOString(),
      };
      
      onImageUpload?.(uploadedImage);
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setIsUploading(false);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.gif']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const clearPreview = () => {
    setPreview(null);
  };

  if (preview && !isUploading) {
    return (
      <Card className={cn("relative overflow-hidden", className)}>
        <CardContent className="p-0">
          <div className="relative">
            <img
              src={preview}
              alt="Uploaded product"
              className="w-full h-64 object-cover"
            />
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2"
              onClick={clearPreview}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="p-4">
            <p className="text-sm text-muted-foreground">
              Image uploaded successfully! Ready to generate ad variations.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn("border-dashed", className)}>
      <CardContent className="p-6">
        <div
          {...getRootProps()}
          className={cn(
            "flex flex-col items-center justify-center py-12 px-6 cursor-pointer transition-colors rounded-lg",
            isDragActive ? "bg-accent/10 border-accent" : "hover:bg-muted/50",
            isUploading && "opacity-50 cursor-not-allowed"
          )}
        >
          <input {...getInputProps()} disabled={isUploading} />
          
          <div className="text-center space-y-4">
            {isUploading ? (
              <>
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto" />
                <p className="text-sm text-muted-foreground">Uploading image...</p>
              </>
            ) : (
              <>
                <div className="mx-auto h-12 w-12 text-muted-foreground">
                  {isDragActive ? <Upload className="h-full w-full" /> : <ImageIcon className="h-full w-full" />}
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">
                    {isDragActive ? 'Drop your image here' : 'Upload product image'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG, WEBP up to 10MB
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}