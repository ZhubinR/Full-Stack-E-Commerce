'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Lock, Save, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { updateUserProfile, updateUserPassword, getUserProfile } from '@/actions/user/profile';
import { cn } from '@/lib/utils';

interface ProfileFormData {
  firstName: string;
  lastName: string;
  email: string;
  nationalCode: string;
  job: string;
}

interface PasswordFormData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export default function AccountSettings() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState({
    profile: false,
    password: false,
  });

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfile,
    formState: { errors: profileErrors },
  } = useForm<ProfileFormData>();

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPassword,
    watch: watchPassword,
    formState: { errors: passwordErrors },
  } = useForm<PasswordFormData>();

  // Load user profile data
  useEffect(() => {
    const loadProfile = async () => {
      const result = await getUserProfile();
      if (result.success && result.data) {
        resetProfile(result.data);
      }
    };
    loadProfile();
  }, [resetProfile]);

  const onSubmitProfile = async (data: ProfileFormData) => {
    setIsLoading({ ...isLoading, profile: true });
    try {
      const result = await updateUserProfile(data);
      toast({
        title: result.success ? 'موفقیت' : 'خطا',
        description: result.message,
        variant: result.success ? 'success' : 'destructive',
      });
    } catch (error: unknown) {
      console.log(error);
      toast({
        title: 'خطا',
        description: 'خطایی در به‌روزرسانی پروفایل رخ داد',
        variant: 'destructive',
      });
    } finally {
      setIsLoading({ ...isLoading, profile: false });
    }
  };

  const onSubmitPassword = async (data: PasswordFormData) => {
    if (data.newPassword !== data.confirmPassword) {
      toast({
        title: 'خطا',
        description: 'رمز عبور جدید و تکرار آن مطابقت ندارند',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading({ ...isLoading, password: true });
    try {
      const result = await updateUserPassword(data);
      toast({
        title: result.success ? 'موفقیت' : 'خطا',
        description: result.message,
        variant: result.success ? 'success' : 'destructive',
      });
      if (result.success) {
        resetPassword();
      }
    } catch (error: unknown) {
      console.log(error);
      toast({
        title: 'خطا',
        description: 'خطایی در تغییر رمز عبور رخ داد',
        variant: 'destructive',
      });
    } finally {
      setIsLoading({ ...isLoading, password: false });
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            اطلاعات حساب کاربری
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleProfileSubmit(onSubmitProfile)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">نام</Label>
                <Input
                  id="firstName"
                  {...registerProfile('firstName', { required: 'نام الزامی است' })}
                  className={cn('input', profileErrors.firstName && 'border-red-500')}
                />
                {profileErrors.firstName && (
                  <p className="text-red-500 text-sm mt-1">{profileErrors.firstName.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="lastName">نام خانوادگی</Label>
                <Input
                  id="lastName"
                  {...registerProfile('lastName', { required: 'نام خانوادگی الزامی است' })}
                  className={cn('input', profileErrors.lastName && 'border-red-500')}
                />
                {profileErrors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{profileErrors.lastName.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="email">ایمیل</Label>
                <Input
                  id="email"
                  type="email"
                  {...registerProfile('email', {
                    required: 'ایمیل الزامی است',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'ایمیل معتبر نیست',
                    },
                  })}
                  className={cn('input', profileErrors.email && 'border-red-500')}
                />
                {profileErrors.email && (
                  <p className="text-red-500 text-sm mt-1">{profileErrors.email.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="nationalCode">کدملی (اختیاری)</Label>
                <Input
                  id="nationalCode"
                  {...registerProfile('nationalCode', {
                    pattern: {
                      value: /^\d{10}$/,
                      message: 'کد ملی باید 10 رقمی باشد',
                    },
                  })}
                  className={cn('input', profileErrors.nationalCode && 'border-red-500')}
                />
                {profileErrors.nationalCode && (
                  <p className="text-red-500 text-sm mt-1">{profileErrors.nationalCode.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="job">شغل (اختیاری)</Label>
                <Input id="job" {...registerProfile('job')} />
              </div>
            </div>

            <Button type="submit" disabled={isLoading.profile}>
              {isLoading.profile ? (
                <>
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                  در حال ذخیره...
                </>
              ) : (
                <>
                  <Save className="ml-2 h-4 w-4" />
                  ذخیره تغییرات
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Password Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            تغییر رمز عبور
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePasswordSubmit(onSubmitPassword)} className="space-y-4">
            <div>
              <Label htmlFor="currentPassword">رمز عبور فعلی</Label>
              <Input
                id="currentPassword"
                type="password"
                {...registerPassword('currentPassword', {
                  required: 'رمز عبور فعلی الزامی است',
                  minLength: {
                    value: 6,
                    message: 'رمز عبور باید حداقل 6 کاراکتر باشد',
                  },
                })}
                className={cn('input', passwordErrors.currentPassword && 'border-red-500')}
              />
              {passwordErrors.currentPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {passwordErrors.currentPassword.message}
                </p>
              )}
            </div>
            <div>
              <Label htmlFor="newPassword">رمز عبور جدید</Label>
              <Input
                id="newPassword"
                type="password"
                {...registerPassword('newPassword', {
                  required: 'رمز عبور جدید الزامی است',
                  minLength: {
                    value: 6,
                    message: 'رمز عبور باید حداقل 6 کاراکتر باشد',
                  },
                })}
                className={cn('input', passwordErrors.newPassword && 'border-red-500')}
              />
              {passwordErrors.newPassword && (
                <p className="text-red-500 text-sm mt-1">{passwordErrors.newPassword.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="confirmPassword">تکرار رمز عبور جدید</Label>
              <Input
                id="confirmPassword"
                type="password"
                {...registerPassword('confirmPassword', {
                  required: 'تکرار رمز عبور الزامی است',
                  validate: (value) =>
                    value === watchPassword('newPassword') ||
                    'رمز عبور جدید و تکرار آن مطابقت ندارند',
                })}
                className={cn('input', passwordErrors.confirmPassword && 'border-red-500')}
              />
              {passwordErrors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {passwordErrors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button type="submit" disabled={isLoading.password}>
              {isLoading.password ? (
                <>
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                  در حال تغییر رمز عبور...
                </>
              ) : (
                'تغییر رمز عبور'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
