import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import CertificateCard from '../components/certificate/CertificateCard.jsx';
import { useProgress } from '../contexts/ProgressContext.jsx';

const TOTAL_LESSONS = 4;

export default function Certificates() {
  const { progress } = useProgress();
  const passedQuiz = progress.quizResults.find((r) => r.passed);
  const eligible =
    progress.lessonsCompleted.length >= TOTAL_LESSONS && Boolean(passedQuiz);

  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Vyeti vya Kidijitali"
            title="Vyeti Vyako vya Kukamilisha"
            subtitle="Pata cheti chako baada ya kukamilisha masomo na kupitisha angalau jaribio moja."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container className="mx-auto max-w-2xl">
          {eligible ? (
            <CertificateCard
              studentName={progress.profile.name}
              courseName="Utangulizi wa Historia ya Muungano"
              completionDate={passedQuiz.date}
            />
          ) : (
            <div className="rounded-xl border border-dashed border-ink/15 p-10 text-center">
              <p className="font-display text-lg font-semibold text-ink">
                Bado hujastahili cheti
              </p>
              <ul className="mx-auto mt-4 max-w-xs space-y-2 text-left text-sm text-ink/60">
                <li>
                  {progress.lessonsCompleted.length >= TOTAL_LESSONS ? '✅' : '⬜️'}{' '}
                  Kamilisha masomo {TOTAL_LESSONS} kwenye ukurasa wa Jifunze (
                  {progress.lessonsCompleted.length}/{TOTAL_LESSONS})
                </li>
                <li>{passedQuiz ? '✅' : '⬜️'} Pitisha angalau jaribio moja</li>
              </ul>
            </div>
          )}
        </Container>
      </section>
    </PageWrapper>
  );
}
