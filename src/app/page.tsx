import Overlays from '@/components/Overlays';
import Loader from '@/components/Loader';
import Nav from '@/components/Nav';
import Hud from '@/components/Hud';
import Footer from '@/components/Footer';
import DoomsNight from '@/components/DoomsNight';
import IdCardPopup from '@/components/IdCardPopup';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Archive from '@/components/sections/Archive';
import Chronicle from '@/components/sections/Chronicle';
import Incursion from '@/components/sections/Incursion';
import Timeline from '@/components/sections/Timeline';
import Problems from '@/components/sections/Problems';
import Speakers from '@/components/sections/Speakers';
import Mentorship from '@/components/sections/Mentorship';
import Evaluation from '@/components/sections/Evaluation';
import Judges from '@/components/sections/Judges';
import Prizes from '@/components/sections/Prizes';
import Sponsors from '@/components/sections/Sponsors';
import Submission from '@/components/sections/Submission';
import Faq from '@/components/sections/Faq';
import IdCard from '@/components/sections/IdCard';
import Finale from '@/components/sections/Finale';

export default function Page() {
  return (
    <>
      <Overlays />
      <Loader />
      <Nav />
      <Hud />
      <main>
        <Hero />
        <About />
        <Archive />
        <Chronicle />
        <Incursion />
        <Timeline />
        <Problems />
        <Speakers />
        <Mentorship />
        <Evaluation />
        <Judges />
        <Prizes />
        <Sponsors />
        <Submission />
        <Faq />
        <IdCard />
        <Finale />
      </main>
      <Footer />
      <IdCardPopup />
      <DoomsNight />
    </>
  );
}
