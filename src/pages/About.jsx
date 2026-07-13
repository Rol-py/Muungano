import { FiTarget, FiUsers, FiCode, FiHeart } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import RevealOnScroll from '../components/common/RevealOnScroll.jsx';
import MediaPlaceholder from '../components/common/MediaPlaceholder.jsx';
import UnionSeam from '../components/common/UnionSeam.jsx';
import { siteConfig } from '../config/site.config.js';

const PILLARS = [
  {
    icon: FiTarget,
    title: 'Dhamira Yetu',
    body: 'Kufanya historia ya Muungano ipatikane, ivutie, na ikumbukwe kwa kizazi kipya cha Watanzania, kupitia teknolojia ya kisasa.',
  },
  {
    icon: FiUsers,
    title: 'Kwa Nani',
    body: 'Wanafunzi, walimu, watafiti, na kila Mtanzania mwenye hamu ya kuelewa vizuri zaidi safari ya taifa lake.',
  },
  {
    icon: FiCode,
    title: 'Jinsi Ilivyojengwa',
    body: 'React, Tailwind CSS, na Framer Motion — zikichanganywa na muundo makini wa uzoefu wa mtumiaji na ufikivu.',
  },
  {
    icon: FiHeart,
    title: 'Kwa Nini Tunajali',
    body: 'Muungano ni mojawapo ya mafanikio makubwa ya Afrika ya baada ya ukoloni. Historia yake inastahili kuenziwa vizuri.',
  },
];

export default function About() {
  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <RevealOnScroll>
            <SectionTitle
              eyebrow="Kuhusu Sisi"
              title={`Kuhusu ${siteConfig.name}`}
              subtitle="Jukwaa la kidijitali lililojengwa kwa ajili ya Elimu ya Muungano Ubunifu Challenge — likichanganya historia, teknolojia, na ubunifu."
            />
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <MediaPlaceholder
              src="/images/heroes/national_museum_tanzania.jpg"
              alt="Ziara katika Jumba la Makumbusho la Taifa, Tanzania"
              expectedPath="/images/heroes/team-photo.jpg"
              aspect="aspect-[4/3]"
            />
          </RevealOnScroll>
        </Container>
      </section>

      <section className="section-y bg-surface">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <RevealOnScroll
                key={p.title}
                delay={i * 0.08}
                className="rounded-lg border border-ink/5 bg-ivory p-6 shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded bg-zanzibar/10 text-zanzibar">
                  <p.icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-ink/60">{p.body}</p>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y bg-ivory">
        <Container className="mx-auto max-w-2xl text-center">
          <SectionTitle
            eyebrow="Changamoto"
            title="Elimu ya Muungano Ubunifu Challenge"
            align="center"
            className="mx-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-ink/70">
            Mradi huu uliwasilishwa kwa ajili ya shindano la ubunifu la TAHLISO (Jumuiya
            ya Wanafunzi Taasisi za Elimu ya Juu Tanzania), lililoandaliwa kuhamasisha
            vijana kubuni mifumo inayosaidia kufikisha elimu kwa umma kuhusu Muungano.
          </p>
          <div className="mx-auto mt-8 max-w-xs">
            <UnionSeam />
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
