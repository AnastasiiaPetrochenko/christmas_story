import { Page, PageHeader } from '@/components/layout/Layout';
import { PlayHeroCards, PlayMoreCards } from '@/components/play/PlayCards';
import { Leaderboard } from '@/components/play/Leaderboard';
import { DailyTeaser } from '@/components/play/DailyTeaser';
import { t } from '@/i18n';

export default function PlayHubPage() {
  return (
    <Page>
      <PageHeader eyebrow={t('play.eyebrow')} title={t('play.title')} description={t('play.description')} />
      <DailyTeaser className="mb-5" />
      <PlayHeroCards />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <PlayMoreCards />
        <Leaderboard />
      </div>
    </Page>
  );
}
