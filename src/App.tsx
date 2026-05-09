import RailNav from "./components/RailNav";
import Masthead from "./components/Masthead";
import LogoMarquee from "./components/LogoMarquee";
import DualPane from "./components/DualPane";
import Capabilities from "./components/Capabilities";
import Reliability from "./components/Reliability";
import Quotes from "./components/Quotes";
import Plans from "./components/Plans";
import EnterpriseCTA from "./components/EnterpriseCTA";
import Boilerplate from "./components/Boilerplate";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <RailNav />
      <main>
        <Masthead />
        <LogoMarquee />
        <DualPane />
        <Capabilities />
        <Reliability />
        <Quotes />
        <Plans />
        <EnterpriseCTA />
      </main>
      <Boilerplate />
    </div>
  );
}
