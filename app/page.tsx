// app/page.jsx - Main page component
import HeroSection from  '@/app/components/HeroSection';
import Services from '@/app/components/Services';
import Process from '@/app/components/Process';
import Testimonials from '@/app/components/Testimonials';
import InquiryForm from '@/app/components/InquiryForm';
import Stats from '@/app/components/Stats';
import PlacementsShowcase from '@/app/components/PlacementsShowcase';
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <HeroSection />
      <Services />
      <Process />
      <Stats />
      <Testimonials />
      <PlacementsShowcase/>
      <InquiryForm />
    </div>
  );
}