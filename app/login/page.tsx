
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="flex min-h-[calc(100vh-7rem)] items-center justify-center bg-slate-100 px-4 py-12">
      <div className="w-full max-w-[420px] rounded-2xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-800 text-2xl font-bold text-white">
            S
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Welcome back
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Sign in to manage your ward meetings.
          </p>
        </div>

        <LoginForm />

        <div className="mt-7 border-t border-slate-100 pt-5 text-center">
          <p className="text-xs text-slate-500">
            Herm​anus Ward Sacrament Meetings
          </p>
        </div>

      </div>
    </main>
  );
}
