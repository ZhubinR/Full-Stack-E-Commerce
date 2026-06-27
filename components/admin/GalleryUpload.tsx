'use client';

import { toast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Input } from '../ui/input';
import { Trash2 } from 'lucide-react';

const uploadToS3 = async (file: File, folderName: string) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folderName', folderName);

  const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/upload`, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) {
    toast({ variant: 'destructive', title: data.message || 'خطا در آپلود!' });
    return null;
  }

  return data.url;
};

interface GalleryUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
  folderName: string;
}

const GalleryUpload = ({ value = [], onChange, folderName }: GalleryUploadProps) => {
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;

    const fileArray = Array.from(files);

    const uploadPromises = fileArray.map((file) => uploadToS3(file, folderName));
    const uploadedUrls = await Promise.all(uploadPromises);

    const validUrls = uploadedUrls.filter((url): url is string => Boolean(url));
    if (validUrls.length) {
      onChange([...value, ...validUrls]);
    }
  };

  const removeImage = (url: string) => {
    onChange(value.filter((img) => img !== url));
  };

  return (
    <div className="space-y-2">
      <Input
        type="file"
        multiple
        accept="image/*"
        onChange={handleUpload}
        className="cursor-pointer"
      />
      <div className="flex flex-wrap gap-3 mt-2">
        {value.map((img, idx) => (
          <div key={idx} className="relative w-[100px] h-[100px]">
            <Image src={img} alt="gallery" fill className="object-cover rounded" />
            <button
              type="button"
              onClick={() => removeImage(img)}
              className="absolute top-1 right-1 bg-white/70 hover:bg-red-500 hover:text-white rounded-full p-1"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryUpload;
