import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import Heading from '../components/typography/Heading.jsx';
import Text from '../components/typography/Text.jsx';
import Button from '../components/buttons/Button.jsx';

export default function NotFound() {
  return (
    <PageWrapper className="flex min-h-[70vh] items-center">
      <Container className="max-w-xl text-center">
        <p className="font-mono text-caption uppercase tracking-widest text-zanzibar">
          404
        </p>
        <Heading as="h1" size="l" className="mt-3">
          Ukurasa haukupatikana
        </Heading>
        <Text prose className="mx-auto mt-4">
          Ukurasa unaoutafuta haupo au umehamishwa. Rudi nyumbani kuendelea kuchunguza
          MuunganoAI.
        </Text>
        <div className="mt-8 flex justify-center">
          <Button to="/" variant="secondary" size="md">
            Rudi Nyumbani
          </Button>
        </div>
      </Container>
    </PageWrapper>
  );
}
