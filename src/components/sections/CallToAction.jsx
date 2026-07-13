import { motion } from 'framer-motion';
import Container from '../common/Container.jsx';
import Button from '../buttons/Button.jsx';
import UnionSeam from '../common/UnionSeam.jsx';

export default function CallToAction() {
  return (
    <section
      className="section-y bg-kilimanjaro-50 dark:bg-union-800"
      aria-labelledby="cta-heading"
    >
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl"
        >
          <h2
            id="cta-heading"
            className="font-display text-heading-l font-semibold text-ink"
          >
            Njoo ujenge urithi na sisi
          </h2>
          <p className="mt-4 font-body text-ink/70">
            Iwe wewe ni mwanafunzi, mwalimu, au mpenzi wa historia — MuunganoAI ni jukwaa
            lako la kuchunguza, kujifunza na kushiriki hadithi ya Muungano.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/jifunze" variant="primary" size="lg">
              Anza Kujifunza
            </Button>
            <Button to="/wasiliana" variant="secondary" size="lg">
              Wasiliana Nasi
            </Button>
          </div>
          <div className="mx-auto mt-10 max-w-xs">
            <UnionSeam />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
