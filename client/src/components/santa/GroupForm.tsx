import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { t } from '@/i18n';
import type { SantaGroupInput } from '@/api';

export const CURRENCIES = ['UAH', 'EUR', 'USD', 'GBP', 'PLN', 'SEK', 'JPY', 'MXN', 'BRL', 'AUD', 'CAD', 'CHF'];

const makeSchema = () =>
  z.object({
    name: z.string().trim().min(2, t('santa.v.name')).max(80),
    description: z.string().trim().max(500),
    budgetAmount: z.string().regex(/^\d{0,7}$/),
    currency: z.string(),
    exchangeDate: z.string(),
  });
type Values = z.infer<ReturnType<typeof makeSchema>>;

interface Props {
  initial?: Partial<SantaGroupInput>;
  submitLabel: string;
  loading?: boolean;
  onSubmit: (input: SantaGroupInput) => void;
  onCancel?: () => void;
}

/** Create / edit a Secret Santa group. */
export function GroupForm({ initial, submitLabel, loading, onSubmit, onCancel }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(makeSchema()),
    defaultValues: {
      name: initial?.name ?? '',
      description: initial?.description ?? '',
      budgetAmount: initial?.budgetAmount ? String(initial.budgetAmount) : '',
      currency: initial?.currency ?? (navigator.language.startsWith('uk') ? 'UAH' : 'EUR'),
      exchangeDate: initial?.exchangeDate?.slice(0, 10) ?? '',
    },
  });

  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={handleSubmit((v) =>
        onSubmit({
          name: v.name,
          description: v.description || null,
          budgetAmount: v.budgetAmount ? Number(v.budgetAmount) : null,
          currency: v.budgetAmount ? v.currency : null,
          exchangeDate: v.exchangeDate || null,
        }),
      )}
    >
      <div>
        <label htmlFor="santa-name" className="label">
          {t('santa.name')}
        </label>
        <input id="santa-name" {...register('name')} placeholder={t('santa.namePlaceholder')} className="input" maxLength={80} />
        {errors.name && <p className="mt-1.5 text-xs text-berry-400">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="santa-desc" className="label">
          {t('santa.descriptionLabel')} <span className="text-muted">{t('common.optional')}</span>
        </label>
        <textarea id="santa-desc" {...register('description')} rows={2} placeholder={t('santa.descriptionPlaceholder')} className="input" maxLength={500} />
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr]">
        <div>
          <label htmlFor="santa-budget" className="label">
            {t('santa.budget')}
          </label>
          <input id="santa-budget" {...register('budgetAmount')} inputMode="numeric" placeholder="500" className="input" />
        </div>
        <div>
          <label htmlFor="santa-currency" className="label">
            {t('santa.currency')}
          </label>
          <select id="santa-currency" {...register('currency')} className="input [&>option]:bg-night-900">
            {CURRENCIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="santa-date" className="label">
            {t('santa.exchangeDate')}
          </label>
          <input id="santa-date" type="date" {...register('exchangeDate')} className="input [color-scheme:dark]" />
        </div>
      </div>
      <div className="flex justify-end gap-3">
        {onCancel && (
          <Button variant="ghost" onClick={onCancel}>
            {t('common.cancel')}
          </Button>
        )}
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
