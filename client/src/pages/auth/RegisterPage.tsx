import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/api';
import { useCountries } from '@/hooks/queries';
import { useAuthStore } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Button } from '@/components/ui/Button';
import { ApiError } from '@/lib/http';
import { AuthShell } from './AuthShell';
import { t } from '@/i18n';
import { byCountryName, countryName } from '@/lib/format';

const makeSchema = () =>
  z
  .object({
    displayName: z.string().trim().min(1, t('auth.v.name')).max(60),
    username: z
      .string()
      .trim()
      .toLowerCase()
      .min(3, t('auth.v.usernameMin'))
      .max(30)
      .regex(/^[a-z0-9_]+$/, t('auth.v.usernameChars')),
    email: z.string().trim().email(t('auth.v.email')),
    password: z
      .string()
      .min(8, t('auth.v.passwordMin'))
      .regex(/[A-Za-z]/, t('auth.v.passwordLetter'))
      .regex(/[0-9]/, t('auth.v.passwordNumber')),
    confirm: z.string(),
    countrySlug: z.string().optional(),
  })
  .refine((v) => v.password === v.confirm, { path: ['confirm'], message: t('auth.v.mismatch') });
type FormValues = z.infer<ReturnType<typeof makeSchema>>;

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/';
  const setSession = useAuthStore((s) => s.setSession);
  const { data: countries = [] } = useCountries();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(makeSchema()) });

  const signup = useMutation({
    mutationFn: ({ confirm: _confirm, ...v }: FormValues) => authApi.register({ ...v, countrySlug: v.countrySlug || null }),
    onSuccess: ({ token, user }) => {
      setSession(token, user);
      toast.success(t('auth.welcomeNew', { name: user.displayName }));
      navigate(from, { replace: true });
    },
    onError: (err) => {
      if (err instanceof ApiError) {
        if (err.details) for (const d of err.details) setError(d.path as keyof FormValues, { message: d.message });
        if (err.status === 409) {
          const emailTaken = err.message === t('errors.EMAIL_TAKEN') || /email/i.test(err.message);
          setError(emailTaken ? 'email' : 'username', { message: err.message });
        }
      }
    },
  });

  const field = (name: keyof FormValues, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label className="label" htmlFor={name}>
        {label}
      </label>
      <input id={name} {...register(name)} className="input" {...props} />
      {errors[name] && <p className="mt-1.5 text-xs text-berry-400">{errors[name]?.message}</p>}
    </div>
  );

  return (
    <AuthShell
      title={t('auth.joinTitle')}
      subtitle={t('auth.joinSubtitle')}
      footer={
        <>
          {t('auth.haveAccount')}{' '}
          <Link to="/login" state={location.state} className="text-gold-300 hover:underline">
            {t('nav.login')}
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit((v) => signup.mutate(v))} className="space-y-4" noValidate>
        {signup.error && !(signup.error instanceof ApiError && (signup.error.details || signup.error.status === 409)) && (
          <p className="rounded-xl bg-berry-500/15 px-4 py-3 text-sm text-berry-400 ring-1 ring-berry-400/30">{signup.error.message}</p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {field('displayName', t('auth.name'), { autoComplete: 'name' })}
          {field('username', t('auth.username'), { autoComplete: 'username' })}
        </div>
        {field('email', t('auth.email'), { type: 'email', autoComplete: 'email' })}
        <div>
          <label className="label" htmlFor="countrySlug">
            {t('auth.whereCelebrate')} <span className="text-muted">{t('common.optional')}</span>
          </label>
          <select id="countrySlug" {...register('countrySlug')} className="input [&>option]:bg-night-900">
            <option value="">{t('editor.chooseCountry')}</option>
            {[...countries].sort(byCountryName).map((c) => (
              <option key={c.slug} value={c.slug}>
                {countryName(c)}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {field('password', t('auth.password'), { type: 'password', autoComplete: 'new-password' })}
          {field('confirm', t('auth.confirm'), { type: 'password', autoComplete: 'new-password' })}
        </div>
        <Button type="submit" size="lg" className="w-full" loading={signup.isPending}>
          {t('auth.create')}
        </Button>
      </form>
    </AuthShell>
  );
}
