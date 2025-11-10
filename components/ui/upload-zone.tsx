import React from 'react';
import { cn } from '@/lib/utils';
import { Card } from './card';
import { ImageIcon, UploadIcon } from 'lucide-react';

interface UploadZoneProps extends React.HTMLAttributes<HTMLDivElement> {
    onFileSelect: (file: File) => void;
    selectedFile: File | null;
    accept?: string;
    maxSize?: number;
}

export const UploadZone = React.forwardRef<HTMLDivElement, UploadZoneProps>(
    ({ className, onFileSelect, selectedFile, accept = 'image/*', maxSize = 5242880, ...props }, ref) => {
        const handleDragOver = (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
        };

        const handleDrop = (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            const file = e.dataTransfer.files[0];
            validateAndSelectFile(file);
        };

        const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (file) validateAndSelectFile(file);
        };

        const validateAndSelectFile = (file: File) => {
            if (!file) return;

            if (!file.type.startsWith('image/')) {
                alert('Please upload an image file');
                return;
            }

            if (file.size > maxSize) {
                alert('File is too large. Maximum size is 5MB');
                return;
            }

            onFileSelect(file);
        };

        return (
            <Card
                ref={ref}
                className={cn(
                    'relative flex flex-col items-center justify-center p-8 text-center border-2 border-dashed rounded-lg cursor-pointer',
                    selectedFile ? 'bg-muted/50' : 'hover:bg-muted/50',
                    className
                )}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                {...props}
            >
                <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleFileInputChange}
                    accept={accept}
                />

                <div className="flex flex-col items-center gap-4">
                    {selectedFile ? (
                        <>
                            <div className="w-32 h-32 mb-4 overflow-hidden rounded-lg">
                                <img
                                    src={URL.createObjectURL(selectedFile)}
                                    alt="Preview"
                                    className="object-cover w-full h-full"
                                    onLoad={() => URL.revokeObjectURL(URL.createObjectURL(selectedFile))}
                                />
                            </div>
                            <p className="text-sm text-muted-foreground">{selectedFile.name}</p>
                        </>
                    ) : (
                        <>
                            <UploadIcon className="w-12 h-12 text-muted-foreground" />
                            <div className="space-y-2">
                                <p className="text-sm font-medium">
                                    Drop your image here or click to browse
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Maximum file size: {Math.round(maxSize / 1024 / 1024)}MB
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </Card>
        );
    }
);