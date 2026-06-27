'use client';

import { useAuthStore } from '@/store/auth';
import LoginFirstStep from './LoginFirstStep';
import LoginVerifyForm from './LoginVerifyForm';

const ShowLoginForms = () => {
  const { authStep } = useAuthStore();

  return (
    <>
      {authStep.currentStep === 'login' && <LoginFirstStep />}
      {authStep.currentStep === 'verify' && <LoginVerifyForm />}
    </>
  );
};

export default ShowLoginForms;
