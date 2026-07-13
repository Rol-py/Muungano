import { useMemo, useState } from 'react';
import { FiFilm } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import FilterChips from '../components/common/FilterChips.jsx';
import VideoCard from '../components/video/VideoCard.jsx';
import VideoPlayer from '../components/video/VideoPlayer.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { useProgress } from '../contexts/ProgressContext.jsx';
import { videos, VIDEO_CATEGORIES } from '../data/videos.js';

export default function Videos() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState(videos.find((v) => v.featured) ?? videos[0]);
  const debouncedQuery = useDebounce(query, 200);
  const { markVideoWatched } = useProgress();

  function selectVideo(v) {
    setSelected(v);
    markVideoWatched(v.id);
  }

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return videos.filter((v) => {
      const matchesCategory = category === 'all' || v.category === category;
      const matchesQuery =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [debouncedQuery, category]);

  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Maktaba ya Video"
            title="Nyaraka, Mahojiano na Kumbukumbu"
            subtitle="Tazama safari ya Muungano ikisimuliwa kwa picha zinazosonga."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <VideoPlayer video={selected} />

          <div>
            <div className="mb-5 flex flex-col gap-4">
              <FilterChips
                options={VIDEO_CATEGORIES}
                active={category}
                onChange={setCategory}
              />
              <SearchBar
                value={query}
                onChange={setQuery}
                placeholder="Tafuta video..."
                label="Tafuta katika maktaba ya video"
              />
            </div>
            <div className="max-h-[640px] space-y-4 overflow-y-auto pr-1">
              {filtered.length === 0 ? (
                <EmptyState
                  icon={FiFilm}
                  title="Hakuna Video Iliyopatikana"
                  message="Jaribu kubadilisha kichujio au maneno ya utafutaji."
                />
              ) : (
                filtered.map((v) => (
                  <VideoCard
                    key={v.id}
                    video={v}
                    onSelect={selectVideo}
                    active={selected?.id === v.id}
                  />
                ))
              )}
            </div>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
