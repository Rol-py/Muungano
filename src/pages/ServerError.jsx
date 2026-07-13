import PageWrapper from '../components/common/PageWrapper.jsx';
import ErrorFallback from '../components/common/ErrorFallback.jsx';

export default function ServerError() {
  return (
    <PageWrapper className="pt-32">
      <ErrorFallback
        title="Samahani, Kitu Kimeharibika"
        message="Huduma haipatikani kwa sasa. Tafadhali jaribu tena baada ya muda mfupi, au rudi kwenye ukurasa wa nyumbani."
        onRetry={() => window.location.reload()}
      />
    </PageWrapper>
  );
}
