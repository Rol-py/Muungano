import { useMemo, useState } from 'react';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import FilterChips from '../components/common/FilterChips.jsx';
import BookmarksList from '../components/dashboard/BookmarksList.jsx';
import { useProgress } from '../contexts/ProgressContext.jsx';

const TYPE_FILTERS = [
  { value: 'all', label: 'Zote' },
  { value: 'lesson', label: 'Masomo' },
  { value: 'timeline', label: 'Ratiba' },
  { value: 'gallery', label: 'Picha' },
  { value: 'video', label: 'Video' },
  { value: 'resource', label: 'Rasilimali' },
];

export default function Bookmarks() {
  const { progress } = useProgress();
  const [type, setType] = useState('all');

  const filtered = useMemo(
    () => progress.bookmarks.filter((b) => type === 'all' || b.type === type),
    [progress.bookmarks, type]
  );

  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Alama Zako"
            title="Vitu Ulivyoweka Alama"
            subtitle="Masomo, matukio ya ratiba, picha, video, na rasilimali ulizoweka alama kwa ajili ya kurejea baadaye."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container className="mx-auto max-w-2xl">
          <FilterChips
            options={TYPE_FILTERS}
            active={type}
            onChange={setType}
            className="mb-8"
          />
          <BookmarksList items={filtered} />
        </Container>
      </section>
    </PageWrapper>
  );
}
