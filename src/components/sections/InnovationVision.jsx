import { motion } from 'framer-motion';
import Container from '../common/Container.jsx';
import GlassCard from '../common/GlassCard.jsx';
import SectionTitle from '../common/SectionTitle.jsx';

export default function InnovationVision() {
  return (
    <section
      className="on-dark relative overflow-hidden section-y bg-union-800"
      aria-labelledby="vision-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_var(--color-zanzibar)_0%,_transparent_45%)] opacity-30"
        aria-hidden="true"
      />
      <Container className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <SectionTitle
          eyebrow="Dira ya Ubunifu"
          title={
            <span id="vision-heading">Historia inayoongozwa na teknolojia ya kesho</span>
          }
          subtitle="MuunganoAI inaonyesha jinsi AI, muundo bora wa mtumiaji, na uhandisi imara vinavyoweza kuwafikishia Watanzania historia yao kwa njia mpya kabisa."
          tone="dark"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            {
              title: 'Uzoefu Unaobinafsishwa',
              body: 'Maudhui yanayojirekebisha kulingana na kiwango cha msomaji.',
            },
            {
              title: 'Maktaba Hai',
              body: 'Ghala linaloendelea kukua la vyanzo halisi vya kihistoria.',
            },
            {
              title: 'Iliyoundwa kwa Kina',
              body: 'Usanifu wa kiufundi unaoruhusu upanuzi bila kuathiri msingi.',
            },
            {
              title: 'Kwa Ufikivu',
              body: 'Inafanya kazi kwa kila mtu, kwenye kifaa chochote.',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <GlassCard animate={false} className="h-full">
                <h3 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-white/70">{item.body}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
