import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import InstitutionCard from '../components/institutions/InstitutionCard.jsx';
import { institutions } from '../data/institutions.js';

export default function Institutions() {
  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Taasisi za Muungano"
            title="Muundo wa Kiutawala wa Muungano"
            subtitle="Jifunze kuhusu taasisi muhimu zinazoendesha Jamhuri ya Muungano wa Tanzania na Zanzibar."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container className="mx-auto max-w-3xl space-y-6">
          {institutions.map((inst, i) => (
            <InstitutionCard key={inst.id} institution={inst} index={i} />
          ))}
        </Container>
      </section>
    </PageWrapper>
  );
}
