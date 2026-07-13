import { motion } from 'framer-motion';
import { FiBookOpen, FiGlobe, FiTrendingUp } from 'react-icons/fi';
import Container from '../common/Container.jsx';
import SectionTitle from '../common/SectionTitle.jsx';

const REASONS = [
  {
    icon: FiBookOpen,
    title: 'Elimu inayofikika',
    body: 'Vitabu vingi vya historia haviwafikii vijana kidijitali. Sisi tunaleta historia mkononi mwao.',
  },
  {
    icon: FiGlobe,
    title: 'Kwa kila Mtanzania',
    body: 'Kutoka Zanzibar hadi Kigoma — jukwaa moja linalowaunganisha wanafunzi wote kwa lugha yao.',
  },
  {
    icon: FiTrendingUp,
    title: 'Imejengwa kukua',
    body: 'Usanifu wa kiteknolojia unaoruhusu maudhui mapya — video, picha na masomo — kuongezwa bila kuvunja mfumo.',
  },
];

export default function WhyPlatform() {
  return (
    <section className="section-y bg-surface" aria-labelledby="why-heading">
      <Container>
        <SectionTitle
          eyebrow="Kwa Nini"
          title={<span id="why-heading">Kwa nini jukwaa hili linahitajika sasa</span>}
          align="center"
          className="mb-14"
        />
        <div className="grid gap-8 sm:grid-cols-3">
          {REASONS.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center sm:text-left"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-union/10 text-union sm:mx-0">
                <reason.icon size={22} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                {reason.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink/70">
                {reason.body}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
