import MainLayout from '@/layouts/MainLayout';
import ShowLoginForms from './_components/ShowLoginForms';

const LoginPage = () => {
  return (
    <MainLayout>
      <section className="wrapper bg-neutral-100">
        <div className="max-w-96 mx-auto">
          <ShowLoginForms />
        </div>
      </section>
    </MainLayout>
  );
};

export default LoginPage;
