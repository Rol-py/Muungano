import Container from '../common/Container.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import StatCard from '../cards/StatCard.jsx';
import { statistics } from '../../data/statistics.js';

export default function Statistics() {
  return (
    <section className="on-dark section-y bg-union-700" aria-labelledby="stats-heading">
      <Container>
        <SectionTitle
          eyebrow="Kwa Nambari"
          title={<span id="stats-heading">Muungano kwa nambari</span>}
          align="center"
          tone="dark"
          className="mb-14"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((stat) => (
            <StatCard key={stat.id} {...stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
