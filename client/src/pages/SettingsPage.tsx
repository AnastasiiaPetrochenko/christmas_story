import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Camera, Trash2 } from 'lucide-react';
import { usersApi } from '@/api';
import { useCountries } from '@/hooks/queries';
import { useAuthStore } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Page, PageHeader } from '@/components/layout/Layout';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { ApiError } from '@/lib/http';
import { t } from '@/i18n';
import { byCountryName, countryName } from '@/lib/format';

const schema = z.object({
  displayName: z.string().trim().min(1, t('settings.v.nameRequired')).max(60),
  bio: z.string().trim().max(280, t('settings.v.bioMax')),
  city: z.string().trim().max(80),
  countrySlug: z.string(),
});
type FormValues = z.infer<typeof schema>;

export default function SettingsPage() {
  const user = useAuthStore((s) => s.user)!;
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data: countries = [] } = useCountries();
  const [avatar, setAvatar] = useState<File | null>(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const preview = useMemo(() => (avatar ? URL.createObjectURL(avatar) : null), [avatar]);
  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isDirty },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      displayName: user.displayName,
      bio: user.bio ?? '',
      city: user.city ?? '',
      countrySlug: user.country?.slug ?? '',
    },
  });

  const save = useMutation({
    mutationFn: (v: FormValues) => {
      const form = new FormData();
      form.set('displayName', v.displayName);
      form.set('bio', v.bio);
      form.set('city', v.city);
      form.set('countrySlug', v.countrySlug);
      if (avatar) form.set('avatar', avatar);
      else if (removeAvatar) form.set('removeAvatar', 'true');
      return usersApi.updateMe(form);
    },
    onSuccess: ({ user: updated }) => {
      setUser(updated);
      qc.invalidateQueries({ queryKey: ['profile', updated.username] });
      toast.success(t('settings.saved'));
      navigate(`/u/${updated.username}`);
    },
    onError: (err) => {
      if (err instanceof ApiError && err.details) for (const d of err.details) setError(d.path as keyof FormValues, { message: d.message });
      toast.error(err.message);
    },
  });

  const shownAvatar = { ...user, avatarUrl: preview ?? (removeAvatar ? null : user.avatarUrl) };

  return (
    <Page className="max-w-3xl">
      <PageHeader eyebrow={t('settings.eyebrow')} title={t('settings.title')} />
      <form onSubmit={handleSubmit((v) => save.mutate(v))} className="card space-y-7 p-6 sm:p-10" noValidate>
        <div className="flex items-center gap-6">
          <Avatar user={shownAvatar} size={96} />
          <div className="flex flex-wrap gap-2">
            <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-gold-400/40 px-4 text-sm text-gold-200 hover:bg-gold-400/10">
              <Camera className="size-4" /> {t('settings.upload')}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  if (f.size > 5 * 1024 * 1024) return toast.error(t('settings.avatarTooBig'));
                  setAvatar(f);
                  setRemoveAvatar(false);
                }}
              />
            </label>
            {(user.avatarUrl || avatar) && (
              <Button
                variant="ghost"
                size="sm"
                icon={<Trash2 className="size-4" />}
                onClick={() => {
                  setAvatar(null);
                  setRemoveAvatar(true);
                }}
              >
                {t('settings.remove')}
              </Button>
            )}
          </div>
        </div>

        <div>
          <label className="label" htmlFor="displayName">
            {t('settings.displayName')}
          </label>
          <input id="displayName" {...register('displayName')} className="input" />
          {errors.displayName && <p className="mt-1.5 text-xs text-berry-400">{errors.displayName.message}</p>}
        </div>
        <div>
          <label className="label" htmlFor="bio">
            {t('settings.bio')}
          </label>
          <textarea id="bio" {...register('bio')} rows={3} className="input" placeholder={t('settings.bioPlaceholder')} />
          <div className="flex justify-between">
            {errors.bio && <p className="mt-1.5 text-xs text-berry-400">{errors.bio.message}</p>}
            <span className="ml-auto mt-1.5 text-xs text-muted">{watch('bio').length}/280</span>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="countrySlug">
              {t('settings.country')}
            </label>
            <select id="countrySlug" {...register('countrySlug')} className="input [&>option]:bg-night-900">
              <option value="">{t('settings.preferNot')}</option>
              {[...countries].sort(byCountryName).map((c) => (
                <option key={c.slug} value={c.slug}>
                  {countryName(c)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="city">
              {t('settings.city')}
            </label>
            <input id="city" {...register('city')} className="input" />
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-white/5 pt-6">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" loading={save.isPending} disabled={!isDirty && !avatar && !removeAvatar}>
            {t('settings.save')}
          </Button>
        </div>
      </form>
    </Page>
  );
}
