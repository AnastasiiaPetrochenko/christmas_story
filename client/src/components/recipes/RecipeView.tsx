import { useState } from 'react';
import { Check, Clock, Flame, Lightbulb, Users } from 'lucide-react';
import type { Difficulty } from '@/types/api';
import { cn, difficultyLabel, formatMinutes } from '@/lib/format';
import { t } from '@/i18n';

interface Props {
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  difficulty: Difficulty;
  tips: string | null;
  ingredients: { id: string; quantity: string; item: string }[];
  steps: { id: string; instruction: string }[];
}

export function RecipeMeta({ servings, prepMinutes, cookMinutes, difficulty }: Pick<Props, 'servings' | 'prepMinutes' | 'cookMinutes' | 'difficulty'>) {
  const items = [
    { icon: Clock, label: t('recipes.prep'), value: formatMinutes(prepMinutes) },
    { icon: Flame, label: t('recipes.cook'), value: formatMinutes(cookMinutes) },
    { icon: Users, label: t('recipes.serves'), value: String(servings) },
    { icon: Check, label: t('recipes.level'), value: difficultyLabel(difficulty) },
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="rounded-2xl border border-white/5 bg-night-950/40 px-4 py-3">
          <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted">
            <Icon className="size-3.5 text-gold-400" /> {label}
          </dt>
          <dd className="mt-1 font-display text-xl text-champagne">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Ingredients (tickable) + numbered method. */
export function RecipeView(props: Props) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setChecked((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="space-y-10">
      <RecipeMeta {...props} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <section>
          <h3 className="font-display text-2xl text-champagne">{t('recipes.ingredients')}</h3>
          <ul className="mt-4 space-y-1.5">
            {props.ingredients.map((i) => (
              <li key={i.id}>
                <label className="flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2 transition hover:bg-white/5">
                  <input type="checkbox" checked={checked.has(i.id)} onChange={() => toggle(i.id)} className="mt-1 accent-[#d4a957]" />
                  <span className={cn('text-sm leading-relaxed', checked.has(i.id) && 'text-muted line-through')}>
                    {i.quantity && <span className="font-medium text-gold-200">{i.quantity} </span>}
                    {i.item}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="font-display text-2xl text-champagne">{t('recipes.method')}</h3>
          <ol className="mt-4 space-y-5">
            {props.steps.map((s, idx) => (
              <li key={s.id} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-400/10 font-display text-lg text-gold-300 ring-1 ring-gold-400/30">
                  {idx + 1}
                </span>
                <p className="pt-1 text-[15px] leading-relaxed text-ink/85">{s.instruction}</p>
              </li>
            ))}
          </ol>
          {props.tips && (
            <div className="mt-8 flex gap-3 rounded-2xl border border-gold-400/15 bg-gold-400/5 p-5">
              <Lightbulb className="size-5 shrink-0 text-gold-300" />
              <p className="text-sm leading-relaxed text-ink/85">{props.tips}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
