'use client';

import React, { forwardRef } from 'react';
import { toast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Input } from '../ui/input';

export const uploadToS3 = async (
  file: File,
  folderName: string,
): Promise<{ type: 'ERROR' | 'SUCCESS'; message: string; url?: string }> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folderName', folderName);

    // Send the file to the API route
    const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/upload`, {
      method: 'POST',
      // headers: {
      //     Authorization: `Bearer ${accessToken}`,
      // },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      return { type: 'ERROR', message: data.message || 'خطا در آپلود عکس!' };
    }

    return data; // { type: 'SUCCESS', message: 'File uploaded', url: 'https://...' }
  } catch (error) {
    console.error('Error uploading file:', error);
    return { type: 'ERROR', message: 'خطایی در آپلود فایل رخ داد.' };
  }
};

interface IProps {
  onChange: (data: string) => void;
  name: string;
  value?: string | null | undefined;
  folderName: string;
  isImage?: boolean;
}

export const validateThumbnailFile = (file: File): { valid: boolean; message?: string } => {
  // const maxSizeInBytes = 1048576; // 1 MB
  const maxSizeInBytes = 2097152; // 2 MB
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  if (!allowedTypes.includes(file.type)) {
    return { valid: false, message: 'فرمت فایل باید عکس باشد' };
  }

  if (file.size > maxSizeInBytes) {
    return { valid: false, message: 'حجم فایل باید کمتر از ۱ مگابایت باشد' };
  }

  return { valid: true };
};

const ImageUpload = forwardRef<HTMLInputElement, IProps>(
  ({ name, onChange, value, folderName, isImage = true }, ref) => {
    const uploadHandler = async (file: File) => {
      try {
        const result = await uploadToS3(file, folderName);

        if (!result || result?.type === 'ERROR') {
          toast({
            variant: 'destructive',
            title: 'در آپلود عکس خطایی رخ داد! دوباره تلاش کنید',
          });
          return;
        }

        toast({
          variant: 'success',
          title: 'عکس با موفقیت در سرور آپلود شد!',
        });

        onChange(result.url || '');
      } catch (error: unknown) {
        console.error(error);
      }
    };

    const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.length) {
        const file = e.target.files[0];

        const validation = validateThumbnailFile(file);
        if (!validation.valid) {
          toast({
            variant: 'destructive',
            title: validation.message,
          });
          return;
        }

        uploadHandler(file);
      }
    };

    return (
      <div className="space-y-2">
        <Input
          type="file"
          accept={isImage ? 'image/*' : undefined}
          onChange={changeHandler}
          name={name}
          ref={ref}
          className="cursor-pointer"
        />
        {value ? (
          <Image
            src={value}
            className="rounded-lg w-[180px] h-[180px]"
            alt="preview"
            title="preview"
            width={180}
            height={180}
          />
        ) : null}
      </div>
    );
  },
);

ImageUpload.displayName = 'ImageUpload';

export default ImageUpload;
