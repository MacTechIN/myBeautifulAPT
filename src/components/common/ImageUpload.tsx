import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { X, Image as ImageIcon } from 'lucide-react';
import imageCompression from 'browser-image-compression';
import { cn } from '../../lib/utils';

interface ImageUploadProps {
    images: File[];
    onImagesChange: (images: File[]) => void;
    maxImages?: number;
}

export const ImageUpload = ({ images, onImagesChange, maxImages = 3 }: ImageUploadProps) => {
    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        const remainingSlots = maxImages - images.length;
        if (remainingSlots <= 0) return;

        const filesToProcess = acceptedFiles.slice(0, remainingSlots);
        const compressedFiles: File[] = [];

        for (const file of filesToProcess) {
            try {
                const options = {
                    maxSizeMB: 1,
                    maxWidthOrHeight: 1920,
                    useWebWorker: true,
                };
                const compressedFile = await imageCompression(file, options);
                compressedFiles.push(compressedFile);
            } catch (error) {
                console.error('Image compression failed:', error);
            }
        }

        onImagesChange([...images, ...compressedFiles]);
    }, [images, maxImages, onImagesChange]);

    const removeImage = (index: number) => {
        const newImages = [...images];
        newImages.splice(index, 1);
        onImagesChange(newImages);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': [] },
        disabled: images.length >= maxImages
    });

    return (
        <div className="space-y-4">
            <div
                {...getRootProps()}
                className={cn(
                    "border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center transition-colors cursor-pointer",
                    isDragActive ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50",
                    images.length >= maxImages && "opacity-50 cursor-not-allowed"
                )}
            >
                <input {...getInputProps()} />
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                    <ImageIcon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">
                    {images.length >= maxImages ? "최대 업로드 수 도달" : "사진 추가하기"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                    최대 {maxImages}장 / 5MB 미만
                </p>
            </div>

            {images.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                    {images.map((file, index) => (
                        <div key={index} className="relative aspect-square rounded-md overflow-hidden bg-muted group">
                            <img
                                src={URL.createObjectURL(file)}
                                alt="Preview"
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                                aria-label="Remove image"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
