import { useMemo, useState } from 'react';
import { FiFileText } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import FilterChips from '../components/common/FilterChips.jsx';
import ResourceCard from '../components/resources/ResourceCard.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { resources, RESOURCE_CATEGORIES } from '../data/resources.js';

export default function Resources() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const debouncedQuery = useDebounce(query, 200);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return resources.filter((r) => {
      const matchesCategory = category === 'all' || r.category === category;
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [debouncedQuery, category]);

  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Maktaba ya Rasilimali"
            title="Hati, Vitabu na Kumbukumbu"
            subtitle="Pata hati muhimu za kihistoria na machapisho yanayohusiana na Muungano."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <FilterChips
              options={RESOURCE_CATEGORIES}
              active={category}
              onChange={setCategory}
            />
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Tafuta rasilimali..."
              label="Tafuta katika maktaba ya rasilimali"
              className="sm:max-w-xs"
            />
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={FiFileText}
              title="Hakuna Rasilimali Iliyopatikana"
              message="Jaribu kubadilisha kichujio au maneno ya utafutaji."
            />
          ) : (
            <div className="space-y-4">
              {filtered.map((r, i) => (
                <ResourceCard key={r.id} resource={r} index={i} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </PageWrapper>
  );
}
