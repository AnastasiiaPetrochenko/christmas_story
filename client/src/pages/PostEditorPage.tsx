import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ChefHat, ImagePlus, Plus, Trash2, X } from 'lucide-react';
import { postsApi } from '@/api';
import { useCategories, useCountries, usePost } from '@/hooks/queries';
import { useAuthStore } from '@/stores/auth';
import { toast } from '@/stores/toast';
import { Page, PageHeader } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';
import { ErrorState, Spinner } from '@/components/ui/States';
import { ApiError } from '@/lib/http';
import { difficulties, cn } from '@/lib/format';
import type { CategorySlug, Post } from '@/types/api';
import { t } from '@/i18n';
import { byCountryName, categoryLabel, countryName } from '@/lib/format';

const MAX_IMAGES = 6;
const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const makeRecipeSchema = () =>
  z.object({
  servings: z.number({ invalid_type_error: t('editor.v.number') }).int().min(1, t('editor.v.atLeast1')).max(100),
  prepMinutes: z.number({ invalid_type_error: t('editor.v.number') }).int().min(0).max(4320),
  cookMinutes: z.number({ invalid_type_error: t('editor.v.number') }).int().min(0).max(4320),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']),
  tips: z.string().max(1000).optional(),
  ingredients: z
    .array(z.object({ quantity: z.string().max(60), item: z.string().trim().min(1, t('editor.v.ingredientRequired')).max(200) }))
    .min(1, t('editor.v.ingredientsMin')),
  steps: z.array(z.object({ text: z.string().trim().min(1, t('editor.v.stepRequired')).max(2000) })).min(1, t('editor.v.stepsMin')),
});

const makeSchema = () =>
  z
  .object({
    title: z.string().trim().min(3, t('editor.v.titleMin')).max(140),
    body: z.string().trim().min(10, t('editor.v.bodyMin')).max(10000),
    country: z.string().min(1, t('editor.v.country')),
    city: z.string().trim().max(80).optional(),
    category: z.enum(['food', 'tradition', 'decoration', 'family-celebration', 'story'], {
      required_error: t('editor.v.category'),
      invalid_type_error: t('editor.v.category'),
      errorMap: () => ({ message: t('editor.v.category') }),
    }),
    includeRecipe: z.boolean(),
    recipe: z.any(),
  })
  .superRefine((v, ctx) => {
    if (!v.includeRecipe) return;
    const r = makeRecipeSchema().safeParse(v.recipe);
    if (!r.success) for (const issue of r.error.issues) ctx.addIssue({ ...issue, path: ['recipe', ...issue.path] });
  });

type FormValues = z.infer<ReturnType<typeof makeSchema>> & { recipe: z.infer<ReturnType<typeof makeRecipeSchema>> };

const emptyRecipe: FormValues['recipe'] = {
  servings: 4,
  prepMinutes: 20,
  cookMinutes: 30,
  difficulty: 'MEDIUM',
  tips: '',
  ingredients: [{ quantity: '', item: '' }],
  steps: [{ text: '' }],
};

function toDefaults(post?: Post, presetCountry?: string | null, presetCategory?: string | null): FormValues {
  if (!post) {
    return {
      title: '',
      body: '',
      country: presetCountry ?? '',
      city: '',
      category: (presetCategory as CategorySlug) ?? ('' as CategorySlug),
      includeRecipe: presetCategory === 'food',
      recipe: emptyRecipe,
    };
  }
  return {
    title: post.title,
    body: post.body,
    country: post.country.slug,
    city: post.city ?? '',
    category: post.category.slug,
    includeRecipe: Boolean(post.recipe),
    recipe: post.recipe
      ? {
          servings: post.recipe.servings,
          prepMinutes: post.recipe.prepMinutes,
          cookMinutes: post.recipe.cookMinutes,
          difficulty: post.recipe.difficulty,
          tips: post.recipe.tips ?? '',
          ingredients: post.recipe.ingredients.map((i) => ({ quantity: i.quantity, item: i.item })),
          steps: post.recipe.steps.map((s) => ({ text: s.instruction })),
        }
      : emptyRecipe,
  };
}

function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1.5 text-xs text-berry-400">{message}</p> : null;
}

export default function PostEditorPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const existing = usePost(id ?? '');
  const [search] = useSearchParams();
  const user = useAuthStore((s) => s.user);

  if (isEdit && existing.isLoading) return <Spinner className="pt-40" />;
  if (isEdit && existing.isError) {
    return (
      <Page>
        <ErrorState error={existing.error} onRetry={() => existing.refetch()} />
      </Page>
    );
  }
  if (isEdit && existing.data && user && existing.data.author.id !== user.id && user.role !== 'ADMIN') {
    return (
      <Page>
        <ErrorState error={new Error(t('editor.notOwner'))} />
      </Page>
    );
  }

  return (
    <PostEditor
      key={id ?? 'new'}
      post={existing.data}
      defaults={toDefaults(existing.data, search.get('country') ?? user?.country?.slug, search.get('category'))}
    />
  );
}

function PostEditor({ post, defaults }: { post?: Post; defaults: FormValues }) {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data: countries = [] } = useCountries();
  const { data: categories = [] } = useCategories();
  const [files, setFiles] = useState<File[]>([]);
  const [removedIds, setRemovedIds] = useState<string[]>([]);
  const [imageError, setImageError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    watch,
    setError,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(makeSchema()) as never, defaultValues: defaults });

  const ingredients = useFieldArray({ control, name: 'recipe.ingredients' });
  const steps = useFieldArray({ control, name: 'recipe.steps' });
  const includeRecipe = watch('includeRecipe');
  const category = watch('category');
  const bodyLength = watch('body')?.length ?? 0;

  const keptImages = (post?.images ?? []).filter((i) => !removedIds.includes(i.id));
  const previews = useMemo(() => files.map((f) => ({ file: f, url: URL.createObjectURL(f) })), [files]);
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews]);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    setImageError(null);
    const incoming = Array.from(list);
    const bad = incoming.find((f) => !ACCEPTED.includes(f.type));
    if (bad) return setImageError(t('editor.badType', { name: bad.name }));
    const big = incoming.find((f) => f.size > MAX_BYTES);
    if (big) return setImageError(t('editor.tooBig', { name: big.name }));
    const room = MAX_IMAGES - keptImages.length - files.length;
    if (incoming.length > room) setImageError(t('editor.tooMany', { max: MAX_IMAGES }));
    setFiles((f) => [...f, ...incoming.slice(0, Math.max(0, room))]);
  };

  const mutation = useMutation({
    mutationFn: (values: FormValues) => {
      const form = new FormData();
      form.set('title', values.title);
      form.set('body', values.body);
      form.set('country', values.country);
      form.set('city', values.city ?? '');
      form.set('category', values.category);
      if (values.includeRecipe) {
        const r = values.recipe;
        form.set(
          'recipe',
          JSON.stringify({
            servings: r.servings,
            prepMinutes: r.prepMinutes,
            cookMinutes: r.cookMinutes,
            difficulty: r.difficulty,
            tips: r.tips || null,
            ingredients: r.ingredients,
            steps: r.steps.map((s: { text: string }) => s.text),
          }),
        );
      } else if (post?.recipe) {
        form.set('recipe', 'null'); // remove an existing recipe
      }
      files.forEach((f) => form.append('images', f));
      if (post) {
        if (removedIds.length) form.set('removeImageIds', JSON.stringify(removedIds));
        return postsApi.update(post.id, form);
      }
      return postsApi.create(form);
    },
    onSuccess: (saved) => {
      qc.setQueryData(['post', saved.id], saved);
      qc.invalidateQueries({ queryKey: ['posts'] });
      qc.invalidateQueries({ queryKey: ['userPosts'] });
      qc.invalidateQueries({ queryKey: ['recipes'] });
      qc.invalidateQueries({ queryKey: ['countries'] });
      toast.success(post ? t('editor.updated') : t('editor.published'));
      navigate(`/community/${saved.id}`);
    },
    onError: (err) => {
      if (err instanceof ApiError && err.details) {
        for (const d of err.details) setError(d.path as keyof FormValues, { message: d.message });
      }
      toast.error(err.message);
    },
  });

  const totalImages = keptImages.length + files.length;
  const rErr = errors.recipe as unknown as Record<string, { message?: string } & Record<number, Record<string, { message?: string }>>> | undefined;

  return (
    <Page className="max-w-4xl">
      <PageHeader
        eyebrow={post ? t('editor.eyebrowEdit') : t('editor.eyebrowNew')}
        title={post ? t('editor.titleEdit') : t('editor.titleNew')}
        description={t('editor.description')}
      />

      <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-8" noValidate>
        {/* Category */}
        <fieldset className="card p-6 sm:p-8">
          <legend className="sr-only">{t('editor.whatSharing')}</legend>
          <p className="label">{t('editor.whatSharing')}</p>
          <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <label
                key={c.slug}
                className={cn(
                  'cursor-pointer rounded-2xl border p-4 transition',
                  category === c.slug ? 'border-gold-400/60 bg-gold-400/10' : 'border-white/10 hover:border-white/20',
                )}
              >
                <input
                  type="radio"
                  value={c.slug}
                  {...register('category', {
                    onChange: (e) => e.target.value === 'food' && !post && setValue('includeRecipe', true),
                  })}
                  className="sr-only"
                />
                <span className="block font-display text-xl text-champagne">{categoryLabel(c.slug, c.name)}</span>
                <span className="mt-1 block text-xs text-muted">{t(`categoryHints.${c.slug}`)}</span>
              </label>
            ))}
          </div>
          <FieldError message={errors.category?.message} />
        </fieldset>

        {/* Story */}
        <div className="card space-y-6 p-6 sm:p-8">
          <div>
            <label htmlFor="title" className="label">
              {t('editor.title')}
            </label>
            <input id="title" {...register('title')} className="input" placeholder={t('editor.titlePlaceholder')} maxLength={140} />
            <FieldError message={errors.title?.message} />
          </div>
          <div>
            <label htmlFor="body" className="label">
              {t('editor.story')}
            </label>
            <textarea
              id="body"
              {...register('body')}
              rows={9}
              className="input resize-y leading-relaxed"
              placeholder={t('editor.storyPlaceholder')}
            />
            <div className="flex justify-between">
              <FieldError message={errors.body?.message} />
              <span className="ml-auto mt-1.5 text-xs text-muted">{bodyLength}/10000</span>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="country" className="label">
                {t('editor.country')}
              </label>
              <select id="country" {...register('country')} className="input [&>option]:bg-night-900">
                <option value="">{t('editor.chooseCountry')}</option>
                {[...countries].sort(byCountryName).map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {countryName(c)}
                  </option>
                ))}
              </select>
              <FieldError message={errors.country?.message} />
            </div>
            <div>
              <label htmlFor="city" className="label">
                {t('editor.city')} <span className="text-muted">{t('common.optional')}</span>
              </label>
              <input id="city" {...register('city')} className="input" placeholder={t('editor.cityPlaceholder')} maxLength={80} />
              <FieldError message={errors.city?.message} />
            </div>
          </div>
        </div>

        {/* Photos */}
        <div className="card p-6 sm:p-8">
          <div className="flex items-baseline justify-between">
            <p className="label">{t('editor.photos')}</p>
            <span className="text-xs text-muted">{t('editor.photosHint', { n: totalImages, max: MAX_IMAGES })}</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {keptImages.map((img) => (
              <div key={img.id} className="group relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-white/10">
                <img src={img.url} alt={img.alt ?? ''} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setRemovedIds((r) => [...r, img.id])}
                  className="absolute right-2 top-2 rounded-full bg-night-950/80 p-1.5 text-white hover:bg-berry-600"
                  aria-label={t('editor.removePhoto')}
                >
                  <X className="size-4" />
                </button>
              </div>
            ))}
            {previews.map((p, i) => (
              <div key={p.url} className="group relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-gold-400/30">
                <img src={p.url} alt={p.file.name} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setFiles((f) => f.filter((_, j) => j !== i))}
                  className="absolute right-2 top-2 rounded-full bg-night-950/80 p-1.5 text-white hover:bg-berry-600"
                  aria-label={t('editor.removePhoto')}
                >
                  <X className="size-4" />
                </button>
                <span className="absolute bottom-2 left-2 rounded-full bg-gold-400 px-2 text-[10px] font-semibold text-night-950">{t('editor.new')}</span>
              </div>
            ))}
            {totalImages < MAX_IMAGES && (
              <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-gold-400/30 text-sm text-muted transition hover:border-gold-400/60 hover:bg-gold-400/5 hover:text-gold-200">
                <ImagePlus className="size-6" />
                {t('editor.addPhotos')}
                <input
                  type="file"
                  accept={ACCEPTED.join(',')}
                  multiple
                  className="sr-only"
                  onChange={(e) => {
                    addFiles(e.target.files);
                    e.target.value = '';
                  }}
                />
              </label>
            )}
          </div>
          {imageError && <p className="mt-3 text-xs text-berry-400">{imageError}</p>}
        </div>

        {/* Recipe */}
        <div className="card p-6 sm:p-8">
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <span className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-gold-400/10 text-gold-300">
                <ChefHat className="size-5" />
              </span>
              <span>
                <span className="block font-display text-xl text-champagne">{t('editor.includeRecipe')}</span>
                <span className="block text-xs text-muted">{t('editor.includeRecipeHint')}</span>
              </span>
            </span>
            <input type="checkbox" {...register('includeRecipe')} className="size-5 accent-[#d4a957]" />
          </label>

          {includeRecipe && (
            <div className="mt-8 space-y-8">
              <div className="grid gap-4 sm:grid-cols-4">
                {(
                  [
                    ['servings', t('editor.servings')],
                    ['prepMinutes', t('editor.prepMin')],
                    ['cookMinutes', t('editor.cookMin')],
                  ] as const
                ).map(([name, label]) => (
                  <div key={name}>
                    <label className="label" htmlFor={name}>
                      {label}
                    </label>
                    <input id={name} type="number" min={0} {...register(`recipe.${name}`, { valueAsNumber: true })} className="input" />
                    <FieldError message={rErr?.[name]?.message} />
                  </div>
                ))}
                <div>
                  <label className="label" htmlFor="difficulty">
                    {t('editor.difficulty')}
                  </label>
                  <select id="difficulty" {...register('recipe.difficulty')} className="input [&>option]:bg-night-900">
                    {difficulties().map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <p className="label">{t('editor.ingredients')}</p>
                <div className="space-y-2">
                  {ingredients.fields.map((f, i) => (
                    <div key={f.id} className="flex gap-2">
                      <input {...register(`recipe.ingredients.${i}.quantity`)} placeholder="200 g" aria-label={t('editor.quantity')} className="input w-32 shrink-0" />
                      <div className="flex-1">
                        <input {...register(`recipe.ingredients.${i}.item`)} placeholder={t('editor.ingredientPlaceholder')} aria-label={t('editor.ingredient')} className="input" />
                        <FieldError message={rErr?.ingredients?.[i]?.item?.message} />
                      </div>
                      <button
                        type="button"
                        onClick={() => ingredients.remove(i)}
                        disabled={ingredients.fields.length === 1}
                        className="h-11 rounded-xl px-3 text-muted hover:text-berry-400 disabled:opacity-30"
                        aria-label={t('editor.removeIngredient')}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <FieldError message={rErr?.ingredients?.message} />
                <Button variant="ghost" size="sm" className="mt-2" icon={<Plus className="size-4" />} onClick={() => ingredients.append({ quantity: '', item: '' })}>
                  {t('editor.addIngredient')}
                </Button>
              </div>

              <div>
                <p className="label">{t('editor.method')}</p>
                <div className="space-y-3">
                  {steps.fields.map((f, i) => (
                    <div key={f.id} className="flex gap-3">
                      <span className="mt-2 flex size-7 shrink-0 items-center justify-center rounded-full bg-gold-400/10 text-sm text-gold-300">{i + 1}</span>
                      <div className="flex-1">
                        <textarea {...register(`recipe.steps.${i}.text`)} rows={2} placeholder={t('editor.stepPlaceholder')} aria-label={t('editor.step', { n: i + 1 })} className="input resize-y" />
                        <FieldError message={rErr?.steps?.[i]?.text?.message} />
                      </div>
                      <button
                        type="button"
                        onClick={() => steps.remove(i)}
                        disabled={steps.fields.length === 1}
                        className="h-11 rounded-xl px-3 text-muted hover:text-berry-400 disabled:opacity-30"
                        aria-label={t('editor.removeStep')}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <FieldError message={rErr?.steps?.message} />
                <Button variant="ghost" size="sm" className="mt-2" icon={<Plus className="size-4" />} onClick={() => steps.append({ text: '' })}>
                  {t('editor.addStep')}
                </Button>
              </div>

              <div>
                <label className="label" htmlFor="tips">
                  {t('editor.tips')} <span className="text-muted">{t('common.optional')}</span>
                </label>
                <textarea id="tips" {...register('recipe.tips')} rows={2} className="input" placeholder={t('editor.tipsPlaceholder')} maxLength={1000} />
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => navigate(-1)}>
            {t('common.cancel')}
          </Button>
          <Button type="submit" size="lg" loading={mutation.isPending}>
            {post ? t('editor.save') : t('editor.publish')}
          </Button>
        </div>
      </form>
    </Page>
  );
}
