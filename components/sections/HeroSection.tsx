"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { Building2, ChevronRight, ChevronLeft, BookOpen, CreditCard, FileText } from "lucide-react";
import { usePublicCourses } from "@/lib/hooks/use-public-courses";
import { homeStats } from "@/data/homeStats";

const typewriterWords = ["التقني", "الإداري", "الرقمي", "اللغوي", "القيادي"];
const heroButtonIconClass = "w-4 h-4 sm:w-5 sm:h-5 lg:w-3.5 lg:h-3.5 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 shrink-0";

export default function HeroSection() {
  const { courses, loading, error, reload } = usePublicCourses();
  const heroCourses = courses.slice(0, 3);
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);

  const slideIndex = currentSlide % Math.max(heroCourses.length, 1);
  const heroCourse = heroCourses[slideIndex];

  // Optimized Typewriter effect
  useEffect(() => {
    const word = typewriterWords[wordIndex];
    const isReadyToDelete = !isDeleting && displayed.length === word.length;
    const isReadyToStartNext = isDeleting && displayed.length === 0;

    const timeout = setTimeout(
      () => {
        if (isReadyToDelete) {
          setIsDeleting(true);
        } else if (isReadyToStartNext) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % typewriterWords.length);
        } else if (isDeleting) {
          setDisplayed(word.slice(0, displayed.length - 1));
        } else {
          setDisplayed(word.slice(0, displayed.length + 1));
        }
      },
      isReadyToDelete ? 1000 : isReadyToStartNext ? 200 : isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex]);

  useEffect(() => {
    if (!autoPlayEnabled || isPaused || heroCourses.length < 2) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.max(heroCourses.length, 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [autoPlayEnabled, isPaused, heroCourses.length]);

  const nextSlide = () => {
    setAutoPlayEnabled(false);
    setCurrentSlide((prev) => (prev + 1) % Math.max(heroCourses.length, 1));
  };
  const prevSlide = () => {
    setAutoPlayEnabled(false);
    setCurrentSlide((prev) => ((prev + heroCourses.length - 1) % Math.max(heroCourses.length, 1)));
  };

  return (
    <section className="home-hero relative lg:min-h-svh flex flex-col items-center justify-start lg:justify-center overflow-hidden bg-[#F8FAFC] pt-[4.5rem] sm:pt-24 pb-12 lg:pt-24 lg:pb-24 w-full max-w-full">

      {/* Particle Grid */}
      <div className="particles-grid opacity-60 pointer-events-none" />

      {/* Ultra Premium Glow Effects matching Dashboard */}
      <div className="absolute top-10 right-[5%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#173A7C]/15 rounded-full blur-[100px] pointer-events-none mix-blend-multiply animate-pulse [animation-duration:8s]" />
      <div className="absolute bottom-10 left-[5%] w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-[#5CB07C]/20 rounded-full blur-[100px] pointer-events-none mix-blend-multiply animate-pulse [animation-duration:10s]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[700px] h-[350px] sm:h-[500px] bg-[#1E4D9D]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Section-wide Ornament Background (bg.webp) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.22] pointer-events-none overflow-hidden z-0 select-none">
        <img src="/bg.webp" alt="" className="w-full h-full object-cover" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-[1700px] mx-auto px-3 sm:px-6 lg:px-6 xl:px-12 2xl:px-16 flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-4 sm:gap-10 lg:gap-4 xl:gap-8 min-h-0 lg:min-h-[450px] xl:min-h-[550px] py-1 sm:py-8 lg:py-4 xl:py-5 pointer-events-none mt-0 lg:mt-0">

        {/* Left Side in LTR / Right Side in RTL (Course Card) */}
        <div className="w-full max-w-[500px] lg:max-w-none lg:w-[30.5%] xl:w-[30%] 2xl:w-[29.5%] order-3 lg:order-1 flex items-stretch justify-center pointer-events-none mb-0 lg:mb-0">
          <motion.div
            key={heroCourse?.slug || "catalog-status"}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="hero-fixed-side-card hero-course-copy-card w-full h-full text-right pointer-events-auto bg-white/40 backdrop-blur-md p-6 sm:p-10 lg:p-6 xl:p-8 2xl:p-10 rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[1.5rem] xl:rounded-[2rem] border border-[#173A7C]/15 shadow-xl grid grid-rows-[auto_minmax(0,1fr)_auto] gap-4 sm:gap-6 lg:gap-4 xl:gap-5 cursor-pointer"
          >
            <h2 className="hero-course-title-premium">
              {heroCourse?.title || "استكشف مسارك التدريبي"}
            </h2>

            <div className="min-h-0 min-w-0 overflow-hidden flex items-center border-y border-[#173A7C]/8 py-3 sm:py-4 lg:py-3 xl:py-4">
              <p className="hero-course-description-premium">
                {heroCourse?.description || (loading ? "جارٍ تحميل الدورات…" : error || "تابع دليل الدورات للاطلاع على البرامج المتاحة.")}
              </p>
            </div>

            <Button href={heroCourse ? `/courses/${heroCourse.slug}` : "/courses"} variant="secondary" className="home-action home-secondary">
              <CreditCard className={heroButtonIconClass} aria-hidden="true" focusable="false" />
              <span>{heroCourse ? "اشترك الآن وادفع بالتقسيط" : "استعرض الدورات"}</span>
            </Button>
            {error && <button type="button" onClick={reload} className="font-bold text-[#173A7C] underline">إعادة المحاولة</button>}
          </motion.div>
        </div>

        {/* Center Side (Glass Block + Stats) */}
        <div className="w-full max-w-[550px] lg:max-w-none lg:w-[39%] xl:w-[40%] 2xl:w-[41%] flex-1 order-1 lg:order-2 flex flex-col items-stretch justify-center gap-4 sm:gap-6 lg:gap-3 xl:gap-8 pointer-events-auto">
          {/* Main Glass Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative bg-white/50 backdrop-blur-[40px] border border-[#173A7C]/15 shadow-[0_40px_80px_-20px_rgba(23,58,124,0.12)] rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[1.5rem] xl:rounded-[2rem] 2xl:rounded-[3rem] p-4 sm:p-10 lg:p-6 xl:p-10 w-full flex flex-col justify-center items-center overflow-hidden transition-all duration-700 hover:shadow-[0_50px_100px_-20px_rgba(23,58,124,0.2)] hover:-translate-y-1 group min-h-0"
          >
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/60 to-transparent pointer-events-none rounded-t-[2.5rem] lg:rounded-t-[1.5rem] xl:rounded-t-[2rem] 2xl:rounded-t-[3rem]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

            <div className="relative z-10 text-center w-full">
              {/* Subtitle */}
              <p className="home-signature">
                منصة النبض المستدام للتدريب المهني
                <svg viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true">
                  <path id="home-wave" pathLength="320" d="M0 12H119L126 9L132 12H140L146 18L153 2L161 22L168 8L174 12H184L191 10L198 12H320" />
                  <use href="#home-wave" />
                </svg>
              </p>

              {/* Main Title */}
              <h1 className="hero-main-title-premium mb-3 sm:mb-6 lg:mb-4 xl:mb-6">
                ابدأ رحلتك
                <br />
                نحو{" "}
                <span className="gradient-text sm:mt-2 lg:mt-1 xl:mt-2 inline-block">التميز المهني</span>
              </h1>

              {/* Typewriter */}
              <div className="hero-typewriter-premium mb-5 sm:mb-8 lg:mb-5 xl:mb-8 h-9 sm:h-12 lg:h-8 xl:h-11 flex items-center justify-center gap-2">
                <span>في المجال</span>
                <span className="font-black min-w-[72px] sm:min-w-[110px] lg:min-w-[80px] xl:min-w-[105px] inline-block text-right tracking-tight">
                  {displayed}
                  <span className="animate-pulse font-normal opacity-40">|</span>
                </span>
              </div>

              {/* CTAs */}
              <div className="home-actions">
                <Button href="/courses" size="lg" className="home-action home-primary">
                  <BookOpen className={heroButtonIconClass} aria-hidden="true" focusable="false" />
                  <span>استكشف الدورات</span>
                </Button>
                <Button href="/corporate" variant="secondary" size="lg" className="home-action home-secondary">
                  <Building2 className={heroButtonIconClass} aria-hidden="true" focusable="false" />
                  <span>دورات الشركات</span>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="w-full relative bg-white/50 backdrop-blur-[40px] border border-[#173A7C]/15 shadow-[0_20px_50px_-10px_rgba(23,58,124,0.1)] rounded-[1.5rem] sm:rounded-[2rem] lg:rounded-[1.25rem] xl:rounded-[1.5rem] p-4 sm:p-6 lg:p-3 xl:p-5 flex flex-row items-center justify-around gap-2 sm:gap-6 lg:gap-2 xl:gap-4 transition-all duration-700 hover:shadow-[0_30px_60px_-10px_rgba(23,58,124,0.18)] hover:-translate-y-0.5 group shrink-0"
          >
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/50 to-transparent pointer-events-none rounded-t-[1.5rem] lg:rounded-t-[1.25rem] xl:rounded-t-[1.5rem]" />

            {/* Stat 1 */}
            <div className="flex flex-row items-center gap-2 sm:gap-4 lg:gap-2 xl:gap-3 relative z-10 w-1/2 justify-center text-right">
              <div className="w-10 h-10 sm:w-16 sm:h-16 lg:w-8 lg:h-8 xl:w-12 xl:h-12 shrink-0 rounded-[1rem] sm:rounded-[1.25rem] lg:rounded-[0.5rem] xl:rounded-[1rem] bg-white/80 flex items-center justify-center shadow-sm border border-white/90 backdrop-blur-md group-hover:scale-110 transition-transform duration-500">
                <svg className="w-5 h-5 sm:w-8 sm:h-8 lg:w-4 lg:h-4 xl:w-6 xl:h-6 text-[#173A7C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <div className="flex flex-col text-right w-auto">
                <span className="hero-stat-number mb-0.5" dir="ltr">{homeStats.courses}</span>
                <span className="text-[10px] sm:text-sm lg:text-[8px] xl:text-[11px] 2xl:text-sm text-slate-600 font-bold tracking-wide">دورة تدريبية</span>
              </div>
            </div>

            {/* Divider */}
            <div className="w-px h-10 sm:h-16 lg:h-8 xl:h-12 bg-black/10 relative z-10 shadow-sm block rounded-full"></div>

            {/* Stat 2 */}
            <div className="flex flex-row items-center gap-2 sm:gap-4 lg:gap-2 xl:gap-3 relative z-10 w-1/2 justify-center text-right">
              <div className="w-10 h-10 sm:w-16 sm:h-16 lg:w-8 lg:h-8 xl:w-12 xl:h-12 shrink-0 rounded-[1rem] sm:rounded-[1.25rem] lg:rounded-[0.5rem] xl:rounded-[1rem] bg-white/80 flex items-center justify-center shadow-sm border border-white/90 backdrop-blur-md group-hover:scale-110 transition-transform duration-500">
                <svg className="w-5 h-5 sm:w-8 sm:h-8 lg:w-4 lg:h-4 xl:w-6 xl:h-6 text-[#5CB07C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="flex flex-col text-right w-auto">
                <span className="hero-stat-number mb-0.5" dir="ltr">{homeStats.trainees}</span>
                <span className="text-[10px] sm:text-sm lg:text-[8px] xl:text-[11px] 2xl:text-sm text-slate-600 font-bold tracking-wide">متدرب ومتدربة</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side in LTR / Left Side in RTL (Image Area) */}
        <div className="w-full max-w-[500px] lg:max-w-none lg:w-[30.5%] xl:w-[30%] 2xl:w-[29.5%] order-2 lg:order-3 flex items-stretch justify-center pointer-events-none">
          <motion.div
            key={heroCourse?.slug || "catalog-status"}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="hero-fixed-side-card home-poster pointer-events-auto"
          >
            <img className="poster-backdrop" src={heroCourse?.image || "/logo.webp"} alt="" aria-hidden="true" />
            <img className="poster-art" src={heroCourse?.image || "/logo.webp"} alt={heroCourse?.title || "النبض المستدام"} />
            {heroCourse && (
              <>
                <img src="/tabby.webp" alt="Tabby" className="poster-tabby" />
                <img src="/Tamara.webp" alt="Tamara" className="poster-tamara" />
              </>
            )}
            <Button href={heroCourse ? `/courses/${heroCourse.slug}` : "/courses"} variant="secondary" className="poster-details">
              <FileText size={17} aria-hidden="true" />
              <span>{heroCourse ? "تفاصيل الدورة" : "الدورات"}</span>
            </Button>
          </motion.div>
        </div>

      </div>

      {/* Carousel Controls Container */}
      <div className="relative mt-8 lg:mt-0 lg:mb-0 lg:absolute lg:bottom-4 xl:bottom-8 left-0 right-0 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 flex items-center justify-center gap-4 sm:gap-6 lg:gap-3 xl:gap-6 z-30 pointer-events-auto mx-auto w-fit bg-white/80 lg:bg-white/40 backdrop-blur-md px-6 sm:px-8 py-2.5 sm:py-3 lg:px-4 lg:py-1.5 xl:px-6 xl:py-2 rounded-full border border-white/70 shadow-lg">
        <button aria-label="الشريحة السابقة" onClick={prevSlide} disabled={heroCourses.length < 2} className="w-10 h-10 sm:w-12 sm:h-12 lg:w-8 lg:h-8 xl:w-10 xl:h-10 rounded-full bg-white/95 hover:bg-[#173A7C] hover:text-white backdrop-blur-xl flex items-center justify-center text-[#173A7C] transition-all shadow-md group/btn ring-2 ring-white/50">
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 lg:w-4 lg:h-4 xl:w-5 xl:h-5 group-hover/btn:scale-110 transition-transform" />
        </button>
        <div className="flex gap-2 sm:gap-3 lg:gap-1.5 xl:gap-2 mx-1 sm:mx-2">
          {heroCourses.map((_, idx) => (
            <button
              key={idx}
              aria-label={`انتقل إلى شريحة ${idx + 1}`}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 sm:h-3 lg:h-1.5 xl:h-2 rounded-full transition-all duration-500 shadow-inner ${slideIndex === idx ? "bg-[#173A7C] w-8 sm:w-10 lg:w-5 xl:w-8" : "bg-slate-300/80 w-2.5 sm:w-3 lg:w-1.5 xl:w-2 hover:bg-[#173A7C]/40"
                }`}
            />
          ))}
        </div>
        <button aria-label="الشريحة التالية" onClick={nextSlide} disabled={heroCourses.length < 2} className="w-10 h-10 sm:w-12 sm:h-12 lg:w-8 lg:h-8 xl:w-10 xl:h-10 rounded-full bg-white/95 hover:bg-[#173A7C] hover:text-white backdrop-blur-xl flex items-center justify-center text-[#173A7C] transition-all shadow-md group/btn ring-2 ring-white/50">
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 lg:w-4 lg:h-4 xl:w-5 xl:h-5 group-hover/btn:scale-110 transition-transform" />
        </button>
      </div>

      {/* Decorative Bottom Divider */}
      <div className="absolute bottom-0 left-0 w-full z-20 pointer-events-none flex flex-col items-center justify-end h-32 lg:h-20 xl:h-24">
        <div className="absolute bottom-0 left-0 w-full h-[80px] bg-gradient-to-b from-transparent to-white/90" />
        <div className="relative w-full z-20">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] md:w-[95%] h-[2px] bg-gradient-to-r from-transparent via-[#5CB07C]/60 to-transparent"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[75%] md:w-[80%] h-[3px] bg-gradient-to-r from-transparent via-[#173A7C]/80 to-transparent blur-[1px]"></div>
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-slate-200/50"></div>
        </div>
      </div>

    </section>
  );
}
