import { useMemo, useState } from 'react';
import { FiHelpCircle } from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import FilterChips from '../components/common/FilterChips.jsx';
import AccordionItem from '../components/common/AccordionItem.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { faqs, FAQ_CATEGORIES } from '../data/faq.js';

export default function FAQ() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);
  const debouncedQuery = useDebounce(query, 200);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return faqs.filter((f) => {
      const matchesCategory = category === 'all' || f.category === category;
      const matchesQuery =
        !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [debouncedQuery, category]);

  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Maswali Yanayoulizwa Mara kwa Mara"
            title="Maswali na Majibu"
            subtitle="Majibu ya haraka kwa maswali ya kawaida kuhusu Muungano na jukwaa hili."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container className="mx-auto max-w-2xl">
          <div className="mb-8 flex flex-col gap-4">
            <FilterChips
              options={FAQ_CATEGORIES}
              active={category}
              onChange={setCategory}
            />
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Tafuta swali..."
              label="Tafuta katika maswali"
            />
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={FiHelpCircle}
              title="Hakuna Swali Lililopatikana"
              message="Jaribu neno lingine au chagua mada tofauti."
            />
          ) : (
            <div>
              {filtered.map((f) => (
                <AccordionItem
                  key={f.id}
                  question={f.question}
                  answer={f.answer}
                  isOpen={openId === f.id}
                  onToggle={() => setOpenId((cur) => (cur === f.id ? null : f.id))}
                />
              ))}
            </div>
          )}
        </Container>
      </section>
    </PageWrapper>
  );
}
