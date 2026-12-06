import CategoriesSection from "@/components/home/CategoriesSection";
import CTASection from "@/components/home/CTASection";
import FAQSection from "@/components/home/FAQSection";
import FeaturedEvents from "@/components/home/FeaturedEvents";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import ImpactStats from "@/components/home/ImpactStats";
import Testimonials from "@/components/home/Testimonials";
import VolunteerStories from "@/components/home/VolunteerStories";

export default function Home() {
  return (
    <main>
      <HeroSection></HeroSection>
      <ImpactStats></ImpactStats>
      <CategoriesSection></CategoriesSection>
      <FeaturedEvents></FeaturedEvents>
      <HowItWorks></HowItWorks>
      <VolunteerStories></VolunteerStories>
      <Testimonials></Testimonials>
      <FAQSection></FAQSection>
      <CTASection></CTASection>

    </main>
  );
}
