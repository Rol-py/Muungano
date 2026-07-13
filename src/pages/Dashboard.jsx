import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTarget, FiAward, FiBookOpen, FiArrowRight, FiZap } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import RevealOnScroll from '../components/common/RevealOnScroll.jsx';
import ProgressRing from '../components/dashboard/ProgressRing.jsx';
import AchievementBadge from '../components/dashboard/AchievementBadge.jsx';
import BookmarksList from '../components/dashboard/BookmarksList.jsx';
import RecentActivityList from '../components/dashboard/RecentActivityList.jsx';
import AnimatedCounter from '../components/dashboard/AnimatedCounter.jsx';
import { useProgress } from '../contexts/ProgressContext.jsx';
import { achievements } from '../data/achievements.js';
import timelineData from '../data/timeline.json';
import { galleryImages } from '../data/galleryImages.js';

const TOTAL_LESSONS = 4;

export default function Dashboard() {
  const { progress, levelInfo } = useProgress();
  const name = progress.profile.name || 'Mwanafunzi';

  const today = new Date().toISOString().slice(0, 10);
  const goalDoneToday =
    progress.dailyGoal.date === today ? progress.dailyGoal.lessonsDone : 0;
  const goalTarget = progress.dailyGoal.lessonsTarget || 1;

  const lessonsPercent = Math.round(
    (progress.lessonsCompleted.length / TOTAL_LESSONS) * 100
  );
  const timelinePercent = Math.round(
    (progress.timelineExplored.length / timelineData.length) * 100
  );
  const galleryPercent = Math.round(
    (progress.galleryExplored.length / galleryImages.length) * 100
  );
  const avgQuizScore = progress.quizResults.length
    ? Math.round(
        progress.quizResults.reduce((s, r) => s + r.percentage, 0) /
          progress.quizResults.length
      )
    : 0;

  const recentQuizResults = [...progress.quizResults].reverse().slice(0, 4);
  const bookmarkPreview = progress.bookmarks.slice(0, 4);
  const certificateEligible =
    progress.lessonsCompleted.length >= TOTAL_LESSONS &&
    progress.quizResults.some((r) => r.passed);

  return (
    <PageWrapper>
      {/* Welcome Section */}
      <section className="on-dark relative overflow-hidden bg-union-700 pb-16 pt-32">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-zanzibar)_0%,_transparent_55%)] opacity-30"
          aria-hidden="true"
        />
        <Container className="relative">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-caption uppercase tracking-widest text-kilimanjaro"
          >
            Karibu tena
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-2 font-display text-heading-l font-semibold text-white"
          >
            Habari, {name}
          </motion.h1>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-glass">
              <p className="font-mono text-[11px] uppercase tracking-wide text-white/50">
                Kiwango (Level)
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-kilimanjaro">
                {levelInfo.level}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-pill bg-white/10">
                <div
                  className="h-full rounded-pill bg-kilimanjaro"
                  style={{ width: `${levelInfo.progressPercent}%` }}
                />
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-glass">
              <p className="font-mono text-[11px] uppercase tracking-wide text-white/50">
                Jumla ya XP
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-display text-2xl font-semibold text-white">
                <FiZap className="text-kilimanjaro" size={20} />
                <AnimatedCounter value={progress.xp} />
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-glass">
              <p className="font-mono text-[11px] uppercase tracking-wide text-white/50">
                Lengo la Leo
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-white">
                {Math.min(goalDoneToday, goalTarget)}/{goalTarget}{' '}
                <span className="text-sm font-normal text-white/60">masomo</span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Learning Progress */}
      <section className="section-y bg-ivory">
        <Container>
          <SectionTitle
            eyebrow="Maendeleo"
            title="Maendeleo Yako ya Kujifunza"
            className="mb-10"
          />
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <RevealOnScroll className="flex justify-center">
              <ProgressRing percent={lessonsPercent} label="Masomo Yaliyokamilika" />
            </RevealOnScroll>
            <RevealOnScroll delay={0.05} className="flex justify-center">
              <ProgressRing percent={timelinePercent} label="Ratiba Iliyochunguzwa" />
            </RevealOnScroll>
            <RevealOnScroll delay={0.1} className="flex justify-center">
              <ProgressRing percent={galleryPercent} label="Picha Zilizoangaliwa" />
            </RevealOnScroll>
            <RevealOnScroll delay={0.15} className="flex justify-center">
              <ProgressRing percent={avgQuizScore} label="Wastani wa Majaribio" />
            </RevealOnScroll>
          </div>
        </Container>
      </section>

      {/* Recommended + Recent Activity */}
      <section className="section-y bg-surface">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="Endelea"
              title="Masomo Yanayopendekezwa"
              className="mb-6"
            />
            <div className="space-y-3">
              {[
                { title: 'Historia ya Msingi', to: '/jifunze' },
                { title: 'Ratiba ya Wakati Kamili', to: '/ratiba' },
                { title: 'Jaribio la Misingi', to: '/jaribio/quiz-msingi' },
              ].map((rec) => (
                <Link
                  key={rec.to}
                  to={rec.to}
                  className="flex items-center justify-between rounded-lg border border-ink/5 bg-ivory px-5 py-4 text-sm font-medium text-ink shadow-soft hover:border-kilimanjaro"
                >
                  {rec.title} <FiArrowRight size={15} />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle
              eyebrow="Historia"
              title="Ulizotembelea Hivi Karibuni"
              className="mb-6"
            />
            <RecentActivityList items={progress.recentlyViewed} />
          </div>
        </Container>
      </section>

      {/* Quiz Results */}
      <section className="section-y bg-ivory">
        <Container>
          <SectionTitle eyebrow="Matokeo" title="Matokeo ya Majaribio" className="mb-8" />
          {recentQuizResults.length === 0 ? (
            <p className="text-sm text-muted">Bado hujafanya jaribio lolote.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {recentQuizResults.map((r, i) => (
                <div
                  key={i}
                  className={`rounded-lg border p-5 text-center ${
                    r.passed
                      ? 'border-success/30 bg-success/5'
                      : 'border-error/30 bg-error/5'
                  }`}
                >
                  <p className="font-mono text-2xl font-semibold text-ink">
                    {r.percentage}%
                  </p>
                  <p className="mt-1 text-xs text-ink/60">
                    {r.score}/{r.total} sahihi
                  </p>
                  <Link
                    to={`/jaribio/${r.quizId}`}
                    className="mt-3 inline-block font-mono text-[11px] uppercase tracking-wide text-zanzibar hover:underline"
                  >
                    Jaribu Tena
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Achievements */}
      <section className="section-y bg-surface">
        <Container>
          <SectionTitle
            eyebrow="Mafanikio"
            title="Mafanikio na Beji"
            subtitle="Fungua mafanikio zaidi kwa kuendelea kujifunza na kufanya majaribio."
            className="mb-8"
          />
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

      {/* Bookmarks + Certificates */}
      <section className="section-y bg-ivory">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center justify-between">
              <SectionTitle eyebrow="Alama" title="Alama Zako" />
              <Link
                to="/alama"
                className="font-mono text-xs uppercase tracking-wide text-zanzibar hover:underline"
              >
                Ona Zote
              </Link>
            </div>
            <BookmarksList items={bookmarkPreview} />
          </div>
          <div>
            <SectionTitle eyebrow="Vyeti" title="Vyeti Vyako" className="mb-6" />
            <div className="flex flex-col items-start gap-4 rounded-lg border border-ink/5 bg-surface p-6 shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-union/10 text-union">
                <FiAward size={20} />
              </span>
              <p className="text-sm text-ink/70">
                {certificateEligible
                  ? 'Hongera! Umestahili cheti chako cha kwanza.'
                  : `Kamilisha masomo ${TOTAL_LESSONS} na upitishe jaribio moja ili kupata cheti chako cha kwanza.`}
              </p>
              <Link
                to="/vyeti"
                className="inline-flex items-center gap-2 rounded-pill bg-union px-5 py-2.5 font-body text-sm font-semibold text-white hover:bg-union-600"
              >
                <FiBookOpen size={15} /> Ona Vyeti
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Daily goal footer CTA */}
      <section className="section-y bg-kilimanjaro-50 text-center dark:bg-union-800">
        <Container className="max-w-lg">
          <FiTarget className="mx-auto text-kilimanjaro-700" size={26} />
          <h2 className="mt-3 font-display text-lg font-semibold text-ink">
            Endelea na Lengo Lako la Leo
          </h2>
          <p className="mt-2 text-sm text-ink/70">
            Kamilisha somo moja zaidi leo ili kuendelea na msululu wako wa kujifunza.
          </p>
          <Link
            to="/jifunze"
            className="mt-5 inline-flex items-center gap-2 rounded-pill bg-kilimanjaro px-6 py-3 font-body text-sm font-semibold text-union hover:bg-kilimanjaro-400"
          >
            Nenda Kujifunza <FiArrowRight size={15} />
          </Link>
        </Container>
      </section>
    </PageWrapper>
  );
}
