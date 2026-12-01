import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/api';
import { useAuthStore } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Button } from '@/components/ui/Button';
import { AuthShell } from './AuthShell';
import { t } from '@/i18n';

const makeSchema = () =>
  z.object({
    email: z.string().trim().email(t('auth.v.email')),
    password: z.string().min(1, t('auth.v.passwordRequired')),
  });
type FormValues = z.infer<ReturnType<typeof makeSchema>>;

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const setSession = useAuthStore((s) => s.setSession);
  const from = (location.state as { from?: string } | null)?.from ?? '/';
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(makeSchema()) });

  const login = useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ token, user }) => {
      setSession(token, user);
      toast.success(t('auth.welcomeToast', { name: user.displayName }));
      navigate(from, { replace: true });
    },
  });

  return (
    <AuthShell
      title={t('auth.welcomeBack')}
      subtitle={t('auth.loginSubtitle')}
      footer={
        <>
          {t('auth.newHere')}{' '}
          <Link to="/register" state={location.state} className="text-gold-300 hover:underline">
            {t('auth.createAccount')}
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit((v) => login.mutate(v))} className="space-y-5" noValidate>
        {login.error && <p className="rounded-xl bg-berry-500/15 px-4 py-3 text-sm text-berry-400 ring-1 ring-berry-400/30">{login.error.message}</p>}
        <div>
          <label className="label" htmlFor="email">
            {t('auth.email')}
          </label>
          <input id="email" type="email" autoComplete="email" {...register('email')} className="input" />
          {errors.email && <p className="mt-1.5 text-xs text-berry-400">{errors.email.message}</p>}
        </div>
        <div>
          <label className="label" htmlFor="password">
            {t('auth.password')}
          </label>
          <input id="password" type="password" autoComplete="current-password" {...register('password')} className="input" />
          {errors.password && <p className="mt-1.5 text-xs text-berry-400">{errors.password.message}</p>}
        </div>
        <Button type="submit" size="lg" className="w-full" loading={login.isPending}>
          {t('auth.login')}
        </Button>
        <button
          type="button"
          onClick={() => {
            setValue('email', 'demo@christmas-world.local');
            setValue('password', 'Christmas2026');
          }}
          className="w-full text-center text-xs text-muted hover:text-gold-200"
        >
          {t('auth.demo')}
        </button>
      </form>
    </AuthShell>
  );
}
