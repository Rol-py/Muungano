import PageWrapper from '../components/common/PageWrapper.jsx';
import Hero from '../components/hero/Hero.jsx';
import AboutMuungano from '../components/sections/AboutMuungano.jsx';
import WhyPlatform from '../components/sections/WhyPlatform.jsx';
import PlatformFeatures from '../components/sections/PlatformFeatures.jsx';
import Statistics from '../components/sections/Statistics.jsx';
import TimelinePreview from '../components/sections/TimelinePreview.jsx';
import InnovationVision from '../components/sections/InnovationVision.jsx';
import CallToAction from '../components/sections/CallToAction.jsx';
import PartnersPlaceholder from '../components/sections/PartnersPlaceholder.jsx';

export default function Home() {
  return (
    <PageWrapper>
      <Hero />
      <AboutMuungano />
      <WhyPlatform />
      <PlatformFeatures />
      <Statistics />
      <TimelinePreview />
      <InnovationVision />
      <CallToAction />
      <PartnersPlaceholder />
    </PageWrapper>
  );
}
