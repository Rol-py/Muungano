import { useMemo, useState } from 'react';
import { FiClock } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import UnionSeam from '../components/common/UnionSeam.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import ScrollProgressBar from '../components/common/ScrollProgressBar.jsx';
import TimelineEntry from '../components/timeline/TimelineEntry.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import timelineData from '../data/timeline.json';

export default function Timeline() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 200);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return timelineData;
    return timelineData.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.subtitle.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.date.toLowerCase().includes(q)
    );
  }, [debouncedQuery]);

  return (
    <PageWrapper>
      <ScrollProgressBar />

      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Ratiba ya Wakati"
            title="Njia Iliyotufikisha kwenye Muungano"
            subtitle="Chunguza matukio makuu ya kihistoria, kutoka miaka ya uhuru hadi kuzaliwa kwa Jamhuri ya Muungano."
            align="center"
            className="mx-auto"
          />
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Tafuta tukio, mwaka, au maneno muhimu..."
            label="Tafuta katika ratiba ya wakati"
            className="mx-auto mt-8 max-w-md"
          />
        </Container>
      </section>

      <section className="section-y bg-surface">
        <Container>
          {filtered.length === 0 ? (
            <EmptyState
              icon={FiClock}
              title="Hakuna Tukio Lililopatikana"
              message={`Hakuna matokeo kwa "${debouncedQuery}". Jaribu maneno mengine.`}
            />
          ) : (
            <div className="relative">
              <div className="absolute left-0 top-0 hidden h-full -translate-x-1/2 lg:left-1/2 lg:block">
                <UnionSeam orientation="vertical" />
              </div>
              <ol className="space-y-16 lg:space-y-24">
                {filtered.map((event, i) => (
                  <li key={event.id}>
                    <TimelineEntry event={event} side={i % 2 === 0 ? 'left' : 'right'} />
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="mx-auto mt-16 max-w-md">
            <UnionSeam />
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
