import Container from '../common/Container.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import FeatureCard from '../cards/FeatureCard.jsx';
import { features } from '../../data/features.js';

export default function PlatformFeatures() {
  return (
    <section className="section-y bg-ivory" aria-labelledby="features-heading">
      <Container>
        <SectionTitle
          eyebrow="Uwezo wa Jukwaa"
          title={
            <span id="features-heading">Kila kitu unachohitaji kujifunza Muungano</span>
          }
          subtitle="Vipengele vilivyoundwa kwa pamoja kutoa uzoefu kamili wa kielimu."
          className="mb-14"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <FeatureCard key={feature.id} {...feature} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
