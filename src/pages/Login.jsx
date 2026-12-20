import AuthForm from '../components/AuthForm';

export default function LoginPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <AuthForm mode="login" />
    </section>
  );
}
