import EventAgenda from "./component/EventAgenda";
import EventInfo from "./component/EventInfo";
import ExploreSection from "./component/ExploreSection";
import FeaturedSpeakers from "./component/FeaturedSpeakers";
import HeroSection from "./component/HeroSection";
import InsightSection from "./component/InsightSection";


export default function Home() {
  return (
    <main>
      <HeroSection />
      <EventInfo />
      <ExploreSection/>
      <FeaturedSpeakers/>
      <InsightSection/>
      <EventAgenda/>
    </main>
  );
}
