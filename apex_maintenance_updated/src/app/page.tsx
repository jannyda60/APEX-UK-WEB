'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

// Types
type LanguageCode = 'es' | 'en' | 'pt';

type Translations = {
  [key in LanguageCode]: {
    'main.title': string;
    'main.subtitle': string;
    'countdown.title': string;
    'countdown.days': string;
    'countdown.hours': string;
    'countdown.minutes': string;
    'countdown.seconds': string;
    'footer.text': string;
    'indicator.text': string;
  };
};

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

// Constants
const LANGUAGES: LanguageCode[] = ['es', 'en', 'pt'];

const LANGUAGE_DURATIONS: { [key in LanguageCode]: number } = {
  es: 8000,
  en: 8000,
  pt: 8000,
};

const TRANSLATIONS: Translations = {
  es: {
    'main.title': 'Estamos en mantenimiento y pronto estaremos en línea',
    'main.subtitle': 'Muy pronto conectando estudiantes de Latinoamérica con el Reino Unido',
    'countdown.title': 'Lanzamiento en',
    'countdown.days': 'Días',
    'countdown.hours': 'Horas',
    'countdown.minutes': 'Minutos',
    'countdown.seconds': 'Segundos',
    'footer.text': '© 2025 APEX DJS INTERNATIONAL LTD.',
    'indicator.text': '🇪🇸 Español',
  },
  en: {
    'main.title': 'We are under maintenance and will be online soon',
    'main.subtitle': 'Soon connecting students from Latin America with the United Kingdom',
    'countdown.title': 'Launching in',
    'countdown.days': 'Days',
    'countdown.hours': 'Hours',
    'countdown.minutes': 'Minutes',
    'countdown.seconds': 'Seconds',
    'footer.text': '© 2025 APEX DJS INTERNATIONAL LTD.',
    'indicator.text': '🇬🇧 English',
  },
  pt: {
    'main.title': 'Estamos em manutenção e estaremos online em breve',
    'main.subtitle': 'Em breve conectando estudantes da América Latina com o Reino Unido',
    'countdown.title': 'Lançamento em',
    'countdown.days': 'Dias',
    'countdown.hours': 'Horas',
    'countdown.minutes': 'Minutos',
    'countdown.seconds': 'Segundos',
    'footer.text': '© 2025 APEX DJS INTERNATIONAL LTD.',
    'indicator.text': '🇧🇷 Português',
  },
};

const BACKGROUND_IMAGES = [
  "https://z-cdn-media.chatglm.cn/files/7320118f-570c-4c39-a3c7-f781e2fc301b_IMG_1105.jpeg?auth_key=1790666478-2aed5fd5630140df9cb4b1fcebc4a3ee-0-bd4e1446b356ccdb6c7009ff105be7d0",
  "https://z-cdn-media.chatglm.cn/files/3ed22ce2-0fe4-407e-9ffe-029ea94deb7f_IMG_1112.jpeg?auth_key=1790666478-9857177a49494194869c6a2306effa80-0-8056c35ff32fc984d5116d97fbd5e887"
];

const LOGO_URL = "https://z-cdn-media.chatglm.cn/files/2f237e59-4a4f-4fd7-86e6-b0cdc61f8fa5_letras%20blancas.png?auth_key=1791034637-3c10fb539636493bbe93fbebc699a4d3-0-5a3c2cc5467e37a96009cdc53f9f654f";

// Social media links
const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=61581350821376",
  instagram: "https://www.instagram.com/apexdjsuk/",
  tiktok: "https://www.tiktok.com/@apexdjsuk",
  linkedin: "https://www.linkedin.com/in/apex-uk-557963386/",
  youtube: "https://www.youtube.com/@APEXDJSINTERNATIONAL",
  x: "https://x.com/APEX_DJS_UK",
  whatsapp: "https://wa.me/447303138706",
  email: "mailto:admin@apex-uk.com"
};

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [countdown, setCountdown] = useState<CountdownState>({ days: '00', hours: '00', minutes: '00', seconds: '00' });
  const [currentLanguageIndex, setCurrentLanguageIndex] = useState(0);
  const [isTextVisible, setIsTextVisible] = useState(true);

  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const languageTimeoutRef = useRef<number | null>(null);
  const langTransitionTimeoutRef = useRef<number | null>(null);
  const currentLanguageCode = LANGUAGES[currentLanguageIndex];
  
  // Background Slideshow Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Countdown Timer Effect
  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setCountdown({
          days: days.toString().padStart(2, '0'),
          hours: hours.toString().padStart(2, '0'),
          minutes: minutes.toString().padStart(2, '0'),
          seconds: seconds.toString().padStart(2, '0'),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Parallax Effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      slidesRef.current.forEach(slide => {
        if (slide) {
          slide.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
        }
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Language Cycling Effect
  const cycleLanguage = useCallback(() => {
    setIsTextVisible(false);

    if(langTransitionTimeoutRef.current) clearTimeout(langTransitionTimeoutRef.current);
    langTransitionTimeoutRef.current = window.setTimeout(() => {
        setCurrentLanguageIndex(prev => (prev + 1) % LANGUAGES.length);
        setIsTextVisible(true);
    }, 800);

    if(languageTimeoutRef.current) clearTimeout(languageTimeoutRef.current);
    languageTimeoutRef.current = window.setTimeout(cycleLanguage, LANGUAGE_DURATIONS[currentLanguageCode] + 800);
  }, [currentLanguageCode]);
  
  useEffect(() => {
      languageTimeoutRef.current = window.setTimeout(cycleLanguage, LANGUAGE_DURATIONS[currentLanguageCode]);
      
      const handleVisibilityChange = () => {
          if (document.hidden) {
              if (languageTimeoutRef.current) clearTimeout(languageTimeoutRef.current);
              if (langTransitionTimeoutRef.current) clearTimeout(langTransitionTimeoutRef.current);
          } else {
             cycleLanguage();
          }
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);

      return () => {
          if (languageTimeoutRef.current) clearTimeout(languageTimeoutRef.current);
          if (langTransitionTimeoutRef.current) clearTimeout(langTransitionTimeoutRef.current);
          document.removeEventListener('visibilitychange', handleVisibilityChange);
      };
  }, []);

  const textOpacityClass = isTextVisible ? 'opacity-100' : 'opacity-30';
  const T = TRANSLATIONS[currentLanguageCode];

  return (
    <div className="bg-black text-white min-h-screen overflow-hidden relative">
      {/* Language Indicator */}
      <div className={`fixed top-4 right-4 z-50 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg text-white font-medium transition-opacity duration-300 text-xs py-1.5 px-3 md:text-sm md:py-2 md:px-4 ${isTextVisible ? 'opacity-70 hover:opacity-100' : 'opacity-30'}`}>
        {T['indicator.text']}
      </div>

      {/* Background Slideshow */}
      <div className="absolute inset-0">
        {BACKGROUND_IMAGES.map((src, index) => (
          <div
            key={src}
            ref={el => slidesRef.current[index] = el}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${currentSlide === index ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={src} alt={`Background ${index + 1}`} className="w-full h-full object-cover scale-110" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 pb-20">
        {/* Logo */}
        <div className="mb-2 -mt-12">
          <div className="relative w-[40rem] h-[20rem] sm:w-[56rem] sm:h-[28rem] lg:w-[72rem] lg:h-[36rem] xl:w-[80rem] xl:h-[40rem] mx-auto group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-orange-500/20 rounded-lg blur-3xl transition-all duration-700 group-hover:from-blue-500/30 group-hover:to-orange-500/30"></div>
            <div className="relative w-full h-full flex items-center justify-center">
              <img src={LOGO_URL} alt="APEX DJS INTERNATIONAL" className="max-w-full max-h-full object-contain [filter:drop-shadow(0_0_40px_rgba(0,87,255,0.5))_brightness(1.2)_contrast(1.4)] mix-blend-screen animate-pulse transition-all duration-500 group-hover:animate-none group-hover:scale-115" />
            </div>
          </div>
        </div>

        {/* Main Message */}
        <div className="text-center mb-6 -mt-16 sm:-mt-20 md:-mt-24">
          <h1 className={`text-[clamp(2.5rem,5vw,3.75rem)] font-bold mb-4 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent animate-fade-in transition-opacity duration-800 ease-in-out ${textOpacityClass}`}>
            {T['main.title']}
          </h1>
          <p className={`text-[clamp(1.25rem,3vw,1.5rem)] text-gray-200 max-w-lg mx-auto animate-fade-in-up transition-opacity duration-800 ease-in-out ${textOpacityClass}`}>
            {T['main.subtitle']}
          </p>
        </div>

        {/* Countdown */}
        <div className="mb-12">
          <h2 className={`text-2xl font-semibold mb-6 text-center animate-fade-in-up transition-opacity duration-800 ease-in-out ${textOpacityClass}`}>
            {T['countdown.title']}
          </h2>
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            <div className="text-center animate-fade-in-up" style={{ animationDelay: '0s' }}>
                <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-2xl hover:shadow-black/30 px-4 py-3 min-w-[4rem] md:px-6 md:py-4 md:min-w-[5rem]">
                    <div className="text-[clamp(1.875rem,4vw,3.125rem)] font-bold text-blue-400">{countdown.days}</div>
                    <div className={`text-[clamp(0.875rem,2vw,1rem)] text-gray-300 mt-2 uppercase transition-opacity duration-800 ease-in-out ${textOpacityClass}`}>{T['countdown.days']}</div>
                </div>
            </div>
             <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-2xl hover:shadow-black/30 px-4 py-3 min-w-[4rem] md:px-6 md:py-4 md:min-w-[5rem]">
                    <div className="text-[clamp(1.875rem,4vw,3.125rem)] font-bold text-blue-400">{countdown.hours}</div>
                    <div className={`text-[clamp(0.875rem,2vw,1rem)] text-gray-300 mt-2 uppercase transition-opacity duration-800 ease-in-out ${textOpacityClass}`}>{T['countdown.hours']}</div>
                </div>
            </div>
             <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-2xl hover:shadow-black/30 px-4 py-3 min-w-[4rem] md:px-6 md:py-4 md:min-w-[5rem]">
                    <div className="text-[clamp(1.875rem,4vw,3.125rem)] font-bold text-blue-400">{countdown.minutes}</div>
                    <div className={`text-[clamp(0.875rem,2vw,1rem)] text-gray-300 mt-2 uppercase transition-opacity duration-800 ease-in-out ${textOpacityClass}`}>{T['countdown.minutes']}</div>
                </div>
            </div>
             <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-2xl hover:shadow-black/30 px-4 py-3 min-w-[4rem] md:px-6 md:py-4 md:min-w-[5rem]">
                    <div className="text-[clamp(1.875rem,4vw,3.125rem)] font-bold text-blue-400">{countdown.seconds}</div>
                    <div className={`text-[clamp(0.875rem,2vw,1rem)] text-gray-300 mt-2 uppercase transition-opacity duration-800 ease-in-out ${textOpacityClass}`}>{T['countdown.seconds']}</div>
                </div>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex mb-8 animate-fade-in-up gap-4 md:gap-6" style={{ animationDelay: '0.4s' }}>
          {/* Facebook */}
          <a 
            href={SOCIAL_LINKS.facebook} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="rounded-full flex items-center justify-center no-underline transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-black/30 bg-blue-600 hover:bg-blue-700 w-10 h-10 md:w-12 md:h-12"
          >
            <svg className="text-white w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a 
            href={SOCIAL_LINKS.instagram} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="rounded-full flex items-center justify-center no-underline transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-black/30 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 w-10 h-10 md:w-12 md:h-12"
          >
            <svg className="text-white w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>

          {/* TikTok */}
          <a 
            href={SOCIAL_LINKS.tiktok} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="rounded-full flex items-center justify-center no-underline transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-black/30 bg-black hover:bg-gray-900 border border-gray-700 w-10 h-10 md:w-12 md:h-12"
          >
            <svg className="text-white w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a 
            href={SOCIAL_LINKS.linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="rounded-full flex items-center justify-center no-underline transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-black/30 bg-blue-800 hover:bg-blue-900 w-10 h-10 md:w-12 md:h-12"
          >
            <svg className="text-white w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>

          {/* YouTube */}
          <a 
            href={SOCIAL_LINKS.youtube} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="rounded-full flex items-center justify-center no-underline transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-black/30 bg-red-600 hover:bg-red-700 w-10 h-10 md:w-12 md:h-12"
          >
            <svg className="text-white w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
            </svg>
          </a>

          {/* X (Twitter) */}
          <a 
            href={SOCIAL_LINKS.x} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="rounded-full flex items-center justify-center no-underline transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-black/30 bg-black hover:bg-gray-900 border border-gray-700 w-10 h-10 md:w-12 md:h-12"
          >
            <svg className="text-white w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>

          {/* WhatsApp */}
          <a 
            href={SOCIAL_LINKS.whatsapp} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="rounded-full flex items-center justify-center no-underline transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-black/30 bg-green-600 hover:bg-green-700 w-10 h-10 md:w-12 md:h-12"
          >
            <svg className="text-white w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
          </a>

          {/* Email */}
          <a 
            href={SOCIAL_LINKS.email} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="rounded-full flex items-center justify-center no-underline transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-black/30 bg-gray-600 hover:bg-gray-700 w-10 h-10 md:w-12 md:h-12"
          >
            <svg className="text-white w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              <path d="m22 7-10 5L2 7"></path>
            </svg>
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-4 right-4 z-10 flex justify-between items-end animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          {/* Left side - Copyright */}
          <p className={`bg-black/50 backdrop-blur-lg p-3 rounded-lg text-xs md:text-sm text-gray-300 transition-opacity duration-800 ease-in-out ${textOpacityClass}`}>
            Copyright © 2025 Apex-UK - All Rights Reserved.
          </p>
          
          {/* Right side - Original footer text */}
          <p className={`bg-black/50 backdrop-blur-lg p-3 rounded-lg text-xs md:text-sm text-gray-300 transition-opacity duration-800 ease-in-out ${textOpacityClass}`}>
            {T['footer.text']}
          </p>
      </footer>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}