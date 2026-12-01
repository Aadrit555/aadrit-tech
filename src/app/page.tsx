import Hero from "@/components/portfolio/Hero";
import ProjectsTable from "@/components/portfolio/ProjectsTable";
import GithubActivity from "@/components/portfolio/GithubActivity";
import AchievementsCarousel from "@/components/portfolio/AchievementsCarousel";
import SkillsBento from "@/components/portfolio/SkillsBento";
import VolunteeringSection from "@/components/portfolio/VolunteeringSection";
import TimelineSection from "@/components/portfolio/TimelineSection";
import ContactSegmentedBar from "@/components/portfolio/ContactSegmentedBar";
import ServicesSection from "@/components/portfolio/ServicesSection";
import TerminalConsole from "@/components/TerminalConsole";
import { profile } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="space-y-0 pb-16">
      {/* 1. Hero Section with rotated status badge and cycling roles */}
      <Hero />

      {/* 2. Projects Table with / DATE, / NAME, / TYPE index */}
      <ProjectsTable />

      {/* 3. GitHub Activity Heatmap */}
      <GithubActivity />

      {/* 4. Achievements Carousel */}
      <AchievementsCarousel />

      {/* 5. Skills Bento Grid */}
      <SkillsBento />

      {/* 6. Volunteering & Lab Section */}
      <VolunteeringSection />

      {/* 7. Education & Milestones Timeline */}
      <TimelineSection />

      {/* 8. Joined Segmented Contact Strip */}
      <ContactSegmentedBar />

      {/* 9. Services & Collaboration Section */}
      <ServicesSection />

      {/* 10. Interactive Terminal Console */}
      <div className="pt-8">
        <TerminalConsole />
      </div>


      {/* Footer */}
      <footer className="py-8 sm:py-12 max-w-5xl mx-auto border-t border-[var(--border)] px-4 sm:px-6 mt-12">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-[var(--muted)]">
          <p>Aadrit &copy; {new Date().getFullYear()} &middot; Systems &amp; Machine Learning</p>
          <div className="flex items-center gap-4">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              className="hover:text-[var(--foreground)] transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
