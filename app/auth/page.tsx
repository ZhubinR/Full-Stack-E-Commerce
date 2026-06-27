import AuthLayout from '@/layouts/AuthLayout';
import LoginForm from './_components/LoginForm';

const AuthPage = async () => {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
};

export default AuthPage;
