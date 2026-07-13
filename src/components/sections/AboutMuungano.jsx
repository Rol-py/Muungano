import { motion } from 'framer-motion';
import Container from '../common/Container.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import Text from '../typography/Text.jsx';

export default function AboutMuungano() {
  return (
    <section
      id="about-muungano"
      className="section-y bg-ivory"
      aria-labelledby="about-heading"
    >
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <SectionTitle
          eyebrow="Asili"
          title={
            <span id="about-heading">Muungano si tukio — ni safari inayoendelea</span>
          }
        />
        <div className="space-y-5">
          <Text prose>
            Mnamo tarehe 26 Aprili 1964, Jamhuri ya Tanganyika na Jamhuri ya Watu wa
            Zanzibar ziliungana kuunda Jamhuri ya Muungano wa Tanzania. Uamuzi huu haukuwa
            tu wa kisiasa — ulikuwa ni tamko la kuamini kuwa umoja ni nguvu.
          </Text>
          <Text prose className="text-ink/70">
            Zaidi ya miongo sita baadaye, kizazi hiki kina jukumu la kuelewa, kuenzi na
            kuendeleza maadili hayo — kwa kutumia zana za kisasa za elimu na teknolojia
            kufikisha historia hii kwa njia inayovutia na inayodumu.
          </Text>
          <motion.blockquote
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-4 border-kilimanjaro pl-5 font-display text-quote italic text-ink"
          >
            &ldquo;Umoja ni nguvu, mtengano ni udhaifu.&rdquo;
          </motion.blockquote>
        </div>
      </Container>
    </section>
  );
}
