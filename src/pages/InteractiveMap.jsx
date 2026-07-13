import { useState } from 'react';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import StylizedMap from '../components/map/StylizedMap.jsx';
import MapLocationPanel from '../components/map/MapLocationPanel.jsx';

export default function InteractiveMap() {
  const [selected, setSelected] = useState(null);

  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Ramani Shirikishi"
            title="Chunguza Maeneo ya Kihistoria"
            subtitle="Bofya nukta kwenye ramani kujifunza kuhusu maeneo na taasisi muhimu za Muungano. Ramani hii ni ya kielelezo, si ya kijiografia sahihi."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div className="aspect-[4/3] w-full">
            <StylizedMap activeId={selected?.id} onSelect={setSelected} />
          </div>
          <MapLocationPanel location={selected} onClose={() => setSelected(null)} />
        </Container>
      </section>
    </PageWrapper>
  );
}
