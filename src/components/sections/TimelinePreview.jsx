import { motion } from 'framer-motion';
import Container from '../common/Container.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import Button from '../buttons/Button.jsx';
import UnionSeam from '../common/UnionSeam.jsx';
import { timelinePreview } from '../../data/timelineData.js';

export default function TimelinePreview() {
  return (
    <section className="section-y bg-surface" aria-labelledby="timeline-heading">
      <Container>
        <SectionTitle
          eyebrow="Ratiba ya Wakati"
          title={<span id="timeline-heading">Njia iliyotufikisha kwenye Muungano</span>}
          subtitle="Matukio manne makuu — kutoka uhuru hadi umoja."
          className="mb-14"
        />

        <div className="relative">
          {/* Desktop spine */}
          <div className="absolute left-1/2 top-0 hidden h-full -translate-x-1/2 lg:block">
            <UnionSeam orientation="vertical" />
          </div>

          <ol className="space-y-10 lg:space-y-16">
            {timelinePreview.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`relative grid gap-3 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 0 ? '' : 'lg:[&>*:first-child]:order-2'
                }`}
              >
                <div className={i % 2 === 0 ? 'lg:text-right' : ''}>
                  <p className="font-mono text-caption uppercase tracking-widest text-kilimanjaro-700">
                    {item.year}
                  </p>
                  <h3 className="mt-1 font-display text-timeline-title font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-body text-timeline-desc text-ink/70">
                    {item.description}
                  </p>
                </div>
                <div aria-hidden="true" />
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-14 flex justify-center">
          <Button to="/ratiba" variant="secondary" size="md">
            Ona Ratiba Kamili
          </Button>
        </div>
      </Container>
    </section>
  );
}
