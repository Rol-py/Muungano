import { useMemo, useState } from 'react';
import { FiImage } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import FilterChips from '../components/common/FilterChips.jsx';
import GalleryCard from '../components/gallery/GalleryCard.jsx';
import Lightbox from '../components/common/Lightbox.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { useProgress } from '../contexts/ProgressContext.jsx';
import { galleryImages, CATEGORIES } from '../data/galleryImages.js';

export default function Gallery() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [activeIndex, setActiveIndex] = useState(null);
  const debouncedQuery = useDebounce(query, 200);
  const { markGalleryViewed } = useProgress();

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return galleryImages.filter((img) => {
      const matchesCategory = category === 'all' || img.category === category;
      const matchesQuery =
        !q ||
        img.title.toLowerCase().includes(q) ||
        img.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [debouncedQuery, category]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  function openAt(i) {
    setActiveIndex(i);
    markGalleryViewed(filtered[i].id);
  }

  const goPrev = () =>
    setActiveIndex((i) => {
      const next = i === null ? null : (i - 1 + filtered.length) % filtered.length;
      if (next !== null) markGalleryViewed(filtered[next].id);
      return next;
    });
  const goNext = () =>
    setActiveIndex((i) => {
      const next = i === null ? null : (i + 1) % filtered.length;
      if (next !== null) markGalleryViewed(filtered[next].id);
      return next;
    });

  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Ghala la Picha"
            title="Kumbukumbu za Kihistoria kwa Picha"
            subtitle="Chunguza mkusanyo unaokua wa picha za kihistoria kutoka safari ya Muungano."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container>
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <FilterChips options={CATEGORIES} active={category} onChange={setCategory} />
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Tafuta picha..."
              label="Tafuta kwenye ghala la picha"
              className="sm:max-w-xs"
            />
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={FiImage}
              title="Hakuna Picha Iliyopatikana"
              message="Jaribu kubadilisha kichujio au maneno ya utafutaji."
            />
          ) : (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {filtered.map((item, i) => (
                <GalleryCard key={item.id} item={item} onOpen={() => openAt(i)} />
              ))}
            </div>
          )}
        </Container>
      </section>

      <Lightbox
        item={activeItem}
        onClose={() => setActiveIndex(null)}
        onPrev={goPrev}
        onNext={goNext}
      />
    </PageWrapper>
  );
}
