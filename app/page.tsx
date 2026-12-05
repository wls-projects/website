import Image from "next/image";
import CurriculumSection from "./components/curriculum-section";
import PhotoGallery from "./components/photo-gallery";

const Arrow = () => <span aria-hidden="true" className="text-xl leading-none">→</span>;

const LinkedInIcon = () => <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current"><path d="M5.2 7.1H1.4V22h3.8V7.1ZM3.3 2A2.3 2.3 0 1 0 3.3 6.6 2.3 2.3 0 0 0 3.3 2ZM22.6 13.45c0-4.48-2.39-6.57-5.58-6.57-2.57 0-3.72 1.41-4.36 2.4V7.1H8.86V22h3.8v-7.37c0-1.94.36-3.82 2.77-3.82 2.37 0 2.4 2.22 2.4 3.95V22h3.8v-8.55Z" /></svg>;
const FacebookIcon = () => <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current"><path d="M14.1 22v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H8.3V14H11v8h3.1Z" /></svg>;

const studentLifePhotos = [
  { src: "/grade-11-computer-learning.jpg", alt: "Grade 11 students learning with computers", label: "Learning together" },
  { src: "/grade-8-exam.jpg", alt: "Grade 8 students taking an exam", label: "Focused learning" },
  { src: "/women-students-playing-football.jpg", alt: "Students playing football", label: "Team spirit" },
  { src: "/women-footballers.jpg", alt: "Women footballers on the field", label: "Life beyond the classroom" },
];

const achievementPhotos = [
  { src: "/30-doctors-graduating.jpg", alt: "Thirty doctors graduating from one class", label: "30 doctors from one graduating class", className: "lg:col-span-2" },
  { src: "/best-school-snnpr.jpg", alt: "Best School in SNNPR award ceremony", label: "Best School in SNNPR", className: "" },
  { src: "/best-school-snnpr-again.jpg", alt: "School trophy for regional achievement", label: "Recognised again for excellence", className: "" },
  { src: "/bennington-college-student.jpg", alt: "Wolaita Liqa student at Bennington College", label: "A Liqa student at Bennington College", className: "lg:col-span-2" },
  { src: "/samson-ramato-graduation.jpg", alt: "Samson Ramato graduating from a United States college", label: "Samson Ramato, graduating in the U.S.", className: "lg:col-span-3" },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className="flex min-w-fit items-center gap-3" href="#top" aria-label="Wolaita Liqa School home">
      <Image className="size-12 object-contain sm:size-[53px]" src="/wolaita-liqa-logo.png" alt="Wolaita Liqa School crest" width={58} height={58} priority={!footer} />
      <span>
        <strong className={`block font-serif text-lg leading-none tracking-tight sm:text-xl ${footer ? "text-white" : "text-[#1d1d1b]"}`}>Wolaita Liqa</strong>
        <small className="mt-1 block text-[10px] font-bold uppercase tracking-[.18em] text-[#a91d28]">School</small>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main className="bg-[#f8f7f4] font-sans text-[#1d1d1b]">
      <div className="bg-[#a91d28] text-xs tracking-wide text-white">
        <div className="mx-auto flex min-h-[38px] w-[min(1180px,calc(100%-48px))] items-center justify-between">
          <p>Wolaita Sodo, Ethiopia <span className="px-2 opacity-60">•</span> Established 2000 E.C.</p>
          <div className="hidden items-center gap-5 sm:flex"><a href="#contact">Contact Us</a><span className="h-4 border-l border-white/30" /><a className="transition-opacity hover:opacity-70" aria-label="Wolaita Liqa School on LinkedIn" title="LinkedIn" href="https://www.linkedin.com/company/wolaita-liqa-school/posts/?feedView=all" target="_blank" rel="noopener noreferrer"><LinkedInIcon /></a><a className="transition-opacity hover:opacity-70" aria-label="Wolaita Liqa School on Facebook" title="Facebook" href="https://web.facebook.com/wolaittadevelopmentwoda" target="_blank" rel="noopener noreferrer"><FacebookIcon /></a></div>
        </div>
      </div>

      <header className="border-b border-[#e9e7e2] bg-white">
        <div className="mx-auto flex min-h-[76px] w-[min(1180px,calc(100%-36px))] flex-wrap items-center justify-between gap-2 pt-3 lg:h-[94px] lg:w-[min(1180px,calc(100%-48px))] lg:flex-nowrap lg:gap-8 lg:pt-0">
          <Brand />
          <nav className="order-3 flex h-10 w-full items-center justify-between overflow-hidden text-[11px] font-semibold lg:order-none lg:h-full lg:w-auto lg:gap-7 lg:text-sm" aria-label="Primary navigation">
            <a className="relative flex h-full items-center after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-[#a91d28]" href="#top">Home</a>
            <a className="flex h-full items-center" href="#life">Our School</a>
            <a className="flex h-full items-center" href="#curriculum">Curriculum</a>
            <a className="flex h-full items-center" href="#life">Student Life</a>
          </nav>
        </div>
      </header>

      <section className="relative flex min-h-[565px] items-center overflow-hidden text-white sm:min-h-[595px]" id="top">
        <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: "url('/Main-gateway.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/10" />
        <div className="relative mx-auto w-[min(1180px,calc(100%-36px))] py-[85px] sm:w-[min(1180px,calc(100%-48px))] sm:py-[105px]">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[.15em]">Learning with purpose</p>
          <h1 className="max-w-[700px] font-serif text-5xl leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-[76px]">More than 20 years<br />of achievement.</h1>
          <p className="mt-6 max-w-[475px] text-[15px] leading-relaxed text-white/90 sm:text-[17px]">Since 2000 E.C., Wolaita Liqa School has helped generations of students learn with purpose, lead with character, and shape a brighter future.</p>
          <div className="mt-7 flex flex-wrap items-center gap-5 sm:gap-8">
            <a className="inline-flex items-center gap-3 border-b border-white pb-1.5 text-[13px] font-bold" href="#about">Discover our school <Arrow /></a>
          </div>
        </div>
        <div className="absolute bottom-7 right-[max(18px,calc((100%-1180px)/2))] flex items-center gap-2.5 text-[11px] uppercase tracking-[.12em]"><span>01</span><i className="w-11 border-t border-white/70" /><span>Wolaita Sodo</span></div>
      </section>

      <section className="border-b border-[#dbd9d4] bg-white" aria-label="School outcomes">
        <div className="mx-auto grid w-[min(1180px,calc(100%-36px))] grid-cols-2 sm:w-[min(1180px,calc(100%-48px))] lg:min-h-[210px] lg:grid-cols-[1.25fr_repeat(4,1fr)]">
          <div className="col-span-2 py-8 lg:col-span-1 lg:py-10 lg:pr-7"><p className="mb-2 text-[11px] font-bold uppercase tracking-[.15em] text-[#a91d28]">The Liqa difference</p><h2 className="font-serif text-[29px] leading-[1.05] tracking-[-.04em]">Results that<br />speak clearly.</h2></div>
          <div className="flex min-h-[145px] flex-col justify-between border-l-0 border-t border-[#dbd9d4] py-6 pr-3 sm:pr-5 lg:min-h-0 lg:border-l lg:border-t-0 lg:px-7 lg:py-9"><strong className="font-serif text-[43px] leading-none tracking-[-.06em] text-[#a91d28] lg:text-[52px]">100<span className="text-[.58em] tracking-normal">%</span></strong><p className="text-xs leading-snug text-[#55534f]">National exam<br />pass rate</p></div>
          <div className="flex min-h-[145px] flex-col justify-between border-l border-t border-[#dbd9d4] py-6 pl-3 sm:pl-5 lg:min-h-0 lg:border-t-0 lg:px-7 lg:py-9"><strong className="font-serif text-[43px] leading-none tracking-[-.06em] text-[#a91d28] lg:text-[52px]">70<span className="text-[.58em] tracking-normal">%+</span></strong><p className="text-xs leading-snug text-[#55534f]">Graduates pursuing<br />medical studies at university</p></div>
          <div className="flex min-h-[145px] flex-col justify-between border-l-0 border-t border-[#dbd9d4] py-6 pr-3 sm:pr-5 lg:min-h-0 lg:border-l lg:border-t-0 lg:px-7 lg:py-9"><strong className="font-serif text-[43px] leading-none tracking-[-.06em] text-[#a91d28] lg:text-[52px]">80<span className="text-[.58em] tracking-normal">+</span></strong><p className="text-xs leading-snug text-[#55534f]">Students admitted<br />to colleges abroad</p></div>
          <div className="col-span-2 flex min-h-[120px] flex-col justify-between border-t border-[#dbd9d4] py-6 lg:col-span-1 lg:min-h-0 lg:border-l lg:px-7 lg:py-9"><strong className="font-serif text-[43px] leading-none tracking-[-.02em] text-[#a91d28] lg:text-[46px]">EN</strong><p className="text-xs leading-snug text-[#55534f]">English as the medium<br />of instruction</p></div>
        </div>
      </section>

      <section className="bg-[#eeeae4] py-16 sm:py-24" id="achievements"><div className="mx-auto w-[min(1180px,calc(100%-36px))] sm:w-[min(1180px,calc(100%-48px))]"><div className="mb-10 grid gap-6 md:grid-cols-[1fr_.8fr] md:items-end"><div><p className="mb-4 text-[11px] font-bold uppercase tracking-[.15em] text-[#a91d28]">Achievements</p><h2 className="max-w-xl font-serif text-[clamp(34px,4vw,51px)] leading-[1.05] tracking-[-.047em]">Our achievements.</h2></div><p className="max-w-md text-base leading-relaxed text-[#595856]">Our students and school community continue to make a difference—locally, nationally, and around the world.</p></div><PhotoGallery photos={achievementPhotos} /></div></section>

      <CurriculumSection />

      <section className="scroll-mt-6 bg-white py-16 sm:py-24" id="life"><div className="mx-auto w-[min(1180px,calc(100%-36px))] sm:w-[min(1180px,calc(100%-48px))]"><div className="mb-10 grid gap-6 md:grid-cols-[1fr_.8fr] md:items-end"><div><p className="mb-4 text-[11px] font-bold uppercase tracking-[.15em] text-[#a91d28]">Student life at Liqa</p><h2 className="max-w-xl font-serif text-[clamp(34px,4vw,51px)] leading-[1.05] tracking-[-.047em]">Learning, friendship, and time to play.</h2></div><p className="max-w-md text-base leading-relaxed text-[#595856]">School life is about more than lessons. It is a place for curiosity, shared effort, new friendships, and a sense of belonging.</p></div><PhotoGallery photos={studentLifePhotos} /></div></section>

      <footer className="bg-[#1e1e1c] text-[#f6f5f2]" id="contact"><div className="mx-auto grid w-[min(1180px,calc(100%-36px))] grid-cols-2 gap-x-4 gap-y-8 py-10 sm:w-[min(1180px,calc(100%-48px))] md:grid-cols-[1.4fr_1fr_1fr] lg:min-h-[180px] lg:grid-cols-[1.55fr_1fr_1.25fr_auto] lg:items-center lg:py-0 lg:gap-7"><div className="col-span-2"><Brand footer /></div><div><p className="mb-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#bfbbc0]">Visit us</p><p className="text-sm leading-relaxed">Motolomi Street 01<br />Wolaita Sodo, South Ethiopia<br />Regional State, Ethiopia</p></div><div><p className="mb-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#bfbbc0]">Get in touch</p><p className="text-sm">P.O. Box 001</p><a className="mt-1 block text-sm" href="tel:+251461800033">+251 46 180 0033</a><a className="mt-1 block text-sm" href="https://www.wolaitatada.org">www.wolaitatada.org</a></div><a className="hidden w-fit border-b border-[#87857f] pb-1.5 text-sm lg:block" href="#top">Back to top ↑</a></div><div className="mx-auto flex min-h-[60px] w-[min(1180px,calc(100%-36px))] flex-col justify-center gap-1 border-t border-[#42413e] py-4 text-[11px] text-[#aaa7a0] sm:w-[min(1180px,calc(100%-48px))] sm:flex-row sm:items-center sm:justify-between sm:py-0"><span>© 2025 Wolaita Liqa School</span><span>School Profile for 2025/26</span></div></footer>
    </main>
  );
}
