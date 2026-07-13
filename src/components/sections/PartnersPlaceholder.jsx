import { FiAward, FiBookOpen, FiFlag, FiUsers } from 'react-icons/fi';
import Container from '../common/Container.jsx';
import IconCard from '../cards/IconCard.jsx';

const PLACEHOLDERS = [
  { icon: FiFlag, label: 'TAHLISO' },
  { icon: FiBookOpen, label: 'UDSM' },
  { icon: FiUsers, label: 'Mdhamini' },
  { icon: FiAward, label: 'Mshirika' },
];

export default function PartnersPlaceholder() {
  return (
    <section className="section-y bg-ivory" aria-label="Wadhamini">
      <Container>
        <p className="mb-8 text-center font-mono text-caption uppercase tracking-widest text-muted">
          Kwa Ushirikiano Na
        </p>
        {/* PARTNER LOGOS PLACEHOLDER — replace these dashed cards with real
            partner/sponsor logos from public/images/logos/ once received. */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PLACEHOLDERS.map((p) => (
            <IconCard key={p.label} icon={p.icon} label={p.label} />
          ))}
        </div>
      </Container>
    </section>
  );
}
