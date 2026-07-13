import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEdit2, FiSave, FiMoon, FiSun, FiGlobe } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import AchievementBadge from '../components/dashboard/AchievementBadge.jsx';
import { useProgress } from '../contexts/ProgressContext.jsx';
import { useTheme } from '../contexts/ThemeContext.jsx';
import { achievements } from '../data/achievements.js';

export default function Profile() {
  const { progress, updateProfile, levelInfo } = useProgress();
  const { theme, toggleTheme } = useTheme();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(progress.profile.name);
  const [institution, setInstitution] = useState(progress.profile.institution);

  function handleSave(e) {
    e.preventDefault();
    updateProfile({ name: name.trim(), institution: institution.trim() });
    setEditing(false);
  }

  const initial = (progress.profile.name || 'M').trim().charAt(0).toUpperCase();
  const unlockedCount = progress.achievementsUnlocked.length;

  return (
    <PageWrapper>
      <section className="on-dark bg-union-700 pb-16 pt-32">
        <Container className="flex flex-col items-center gap-4 text-center">
          {/* AVATAR PLACEHOLDER — replace with real photo upload in a later prompt */}
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-kilimanjaro font-display text-4xl font-bold text-union shadow-glow">
            {initial}
          </span>

          {editing ? (
            <form
              onSubmit={handleSave}
              className="mt-2 flex w-full max-w-sm flex-col gap-3"
            >
              <label className="text-left">
                <span className="sr-only">Jina la Mwanafunzi</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jina lako"
                  className="w-full rounded-pill border border-white/20 bg-white/10 px-4 py-2 text-center text-white placeholder:text-white/40 focus:border-kilimanjaro focus:outline-none"
                />
              </label>
              <label className="text-left">
                <span className="sr-only">Taasisi</span>
                <input
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Taasisi / Chuo (hiari)"
                  className="w-full rounded-pill border border-white/20 bg-white/10 px-4 py-2 text-center text-white placeholder:text-white/40 focus:border-kilimanjaro focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="mx-auto inline-flex items-center gap-2 rounded-pill bg-kilimanjaro px-5 py-2 font-body text-sm font-semibold text-union hover:bg-kilimanjaro-400"
              >
                <FiSave size={14} /> Hifadhi
              </button>
            </form>
          ) : (
            <>
              <h1 className="font-display text-heading-m font-semibold text-white">
                {progress.profile.name || 'Jina la Mwanafunzi'}
              </h1>
              <p className="text-sm text-white/60">
                {progress.profile.institution || 'Taasisi / Chuo (bofya kuhariri)'}
              </p>
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-kilimanjaro hover:text-kilimanjaro-400"
              >
                <FiEdit2 size={12} /> Hariri Wasifu
              </button>
            </>
          )}
        </Container>
      </section>

      <section className="section-y bg-ivory">
        <Container>
          <SectionTitle eyebrow="Takwimu" title="Takwimu za Kujifunza" className="mb-8" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'Kiwango', value: levelInfo.level },
              { label: 'XP Jumla', value: progress.xp },
              { label: 'Masomo', value: progress.lessonsCompleted.length },
              { label: 'Mafanikio', value: `${unlockedCount}/${achievements.length}` },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-ink/5 bg-surface p-5 text-center shadow-card"
              >
                <p className="font-mono text-2xl font-semibold text-kilimanjaro-700">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y bg-surface">
        <Container>
          <SectionTitle eyebrow="Mafanikio" title="Beji Zako" className="mb-8" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {achievements.map((a) => (
              <AchievementBadge
                key={a.id}
                achievement={a}
                unlocked={progress.achievementsUnlocked.includes(a.id)}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y bg-ivory">
        <Container className="grid gap-8 sm:grid-cols-2">
          <div className="rounded-lg border border-ink/5 bg-surface p-6 shadow-card">
            <p className="font-mono text-caption uppercase tracking-widest text-muted">
              Vyeti
            </p>
            <p className="mt-2 text-sm text-ink/70">
              Angalia na kuchapisha vyeti vyako vya kukamilisha.
            </p>
            <Link
              to="/vyeti"
              className="mt-4 inline-block font-mono text-xs uppercase tracking-wide text-zanzibar hover:underline"
            >
              Ona Vyeti →
            </Link>
          </div>

          <div className="rounded-lg border border-ink/5 bg-surface p-6 shadow-card">
            <p className="font-mono text-caption uppercase tracking-widest text-muted">
              Mapendeleo
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-ink/70">Mandhari (Theme)</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-2 rounded-pill border border-ink/15 px-3 py-1.5 text-xs font-semibold text-ink hover:border-kilimanjaro"
              >
                {theme === 'light' ? <FiMoon size={13} /> : <FiSun size={13} />}
                {theme === 'light' ? 'Giza' : 'Mwanga'}
              </button>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-ink/70">Lugha (Language)</span>
              <span
                className="flex items-center gap-1.5 rounded-pill bg-ink/5 px-3 py-1.5 text-xs text-muted"
                title="Lugha nyingine zitaongezwa baadaye"
              >
                <FiGlobe size={13} /> Kiswahili
              </span>
            </div>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
