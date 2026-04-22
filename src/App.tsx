import { useState, useEffect, useRef } from 'react';
import { Heart, Play, Pause, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import img1 from './img/img1.jpeg';
import img2 from './img/img2.jpeg';
import img3 from './img/img3.jpeg';
import img4 from './img/img4.jpeg';
import img5 from './img/img5.jpeg';
import img6 from './img/img6.jpeg';
import audio from './img/tu jo mila.mp3';
function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 500);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
        setIsMuted(false);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const scrollToSection = (index: number) => {
    setCurrentSection(index);
    const element = document.getElementById(`section-${index}`);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-x-hidden">
      {/* Background Music */}
      <audio
        ref={audioRef}
        loop
        src={audio}
      />

      {/* Music Controls */}
      <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-white/10 backdrop-blur-xl rounded-full px-4 py-2 border border-white/20 shadow-lg">
        <button
          onClick={togglePlay}
          className="text-white hover:text-pink-300 transition-colors"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="text-white hover:text-pink-300 transition-colors"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        {!isMuted && (
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-20 accent-pink-400"
          />
        )}
      </div>

      {/* Section 1: Landing Page */}
      <section
        id="section-0"
        className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-rose-100 via-pink-50 to-amber-50"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-200/30 via-pink-100/40 to-amber-100/30 animate-gradient-shift" />
          <FloatingHearts />
          <LightWaves />
          <Particles />
        </div>

        {/* Content */}
        <div
          className={`relative z-10 text-center px-6 transition-all duration-[2000ms] ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        >
          <h1 className="text-6xl md:text-8xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-400 to-amber-400 mb-6 animate-glow">
            I'm Sorry Sai
            <Heart className="inline-block ml-4 text-rose-500 animate-heartbeat" size={60} />
          </h1>
          <div className="text-xl md:text-2xl text-gray-600 font-light mb-12 h-8">
            <TypewriterText text="Every beat of my heart whispers your name..." />
          </div>
          <button
            onClick={() => scrollToSection(1)}
            className="group relative px-12 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full text-lg font-medium overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-pink-300/50 hover:scale-105"
          >
            <span className="relative z-10">Read My Heart</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </div>

        <button
          onClick={() => scrollToSection(1)}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-rose-400"
        >
          <ChevronDown size={40} />
        </button>
      </section>

      {/* Section 2: Story */}
      <section
        id="section-1"
        className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-100 to-amber-50 overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <FloatingHearts density="low" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20">
          <StorySection />
        </div>
      </section>

      {/* Section 3: Apology Letter */}
      <section
        id="section-2"
        className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-amber-50 via-rose-100 to-pink-50 overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-200/20 via-rose-200/20 to-pink-200/20 animate-gradient-shift" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-20">
          <ApologyLetter />
        </div>
      </section>

      {/* Section 4: Memories */}
      <section
        id="section-3"
        className="min-h-screen relative bg-gradient-to-br from-rose-100 via-pink-50 to-amber-100 overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <FloatingHearts density="medium" />
          <Particles />
        </div>
        <div className="relative z-10 py-20">
          <MemoriesSection />
        </div>
      </section>

      {/* Section 5: Proposal */}
      <section
        id="section-4"
        className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-rose-200 via-pink-100 to-amber-100 overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <FloatingHearts density="high" />
          <div className="absolute inset-0 bg-gradient-to-br from-rose-300/30 via-pink-200/30 to-amber-200/30 animate-gradient-shift" />
          <Particles intensity="high" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20">
          <ProposalSection />
        </div>
      </section>
    </div>
  );
}

// Typewriter Animation Component
function TypewriterText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 80);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text]);

  return <span>{displayText}<span className="animate-pulse">|</span></span>;
}

// Floating Hearts Component
function FloatingHearts({ density = 'medium' }: { density?: 'low' | 'medium' | 'high' }) {
  const count = density === 'low' ? 8 : density === 'medium' ? 15 : 25;
  const hearts = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 10,
    size: 15 + Math.random() * 25,
    opacity: 0.1 + Math.random() * 0.3,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute animate-float-up"
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          <Heart
            size={heart.size}
            className="text-rose-400"
            style={{ opacity: heart.opacity }}
          />
        </div>
      ))}
    </div>
  );
}

// Light Waves Component
function LightWaves() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-wave-1" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-200/20 to-transparent animate-wave-2" />
    </div>
  );
}

// Particles Component
function Particles({ intensity = 'normal' }: { intensity?: 'normal' | 'high' }) {
  const count = intensity === 'high' ? 50 : 30;
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 2 + Math.random() * 4,
    delay: Math.random() * 3,
    duration: 3 + Math.random() * 4,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-white animate-particle-glow"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: particle.size,
            height: particle.size,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

// Story Section Component
function StorySection() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const lines = [0, 1, 2, 3];
            lines.forEach((_, index) => {
              setTimeout(() => {
                setVisibleLines(prev => [...prev, index]);
              }, index * 800);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const lines = [
    { text: 'Sai... I made a mistake...', delay: 0 },
    { text: 'I never wanted to hurt you...', delay: 1 },
    { text: 'You mean everything to me...', delay: 2 },
    { text: 'This mistake will never happen again...', delay: 3 },
  ];

  return (
    <div ref={sectionRef} className="space-y-12">
      <h2 className="text-4xl md:text-5xl font-serif text-center text-gray-700 mb-16">
        My Story
      </h2>
      {lines.map((line, index) => (
        <div
          key={index}
          className={`text-2xl md:text-3xl text-center text-gray-600 font-light transition-all duration-1000 ${
            visibleLines.includes(index)
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: `${line.delay * 200}ms` }}
        >
          <span className="inline-block px-8 py-4 bg-white/40 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg">
            {line.text}
          </span>
        </div>
      ))}
    </div>
  );
}

// Apology Letter Component
function ApologyLetter() {
  const [isUnfolded, setIsUnfolded] = useState(false);
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const letterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !isUnfolded) {
            setIsUnfolded(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (letterRef.current) {
      observer.observe(letterRef.current);
    }

    return () => observer.disconnect();
  }, [isUnfolded]);

  useEffect(() => {
    if (isUnfolded) {
      const lines = [0, 1, 2, 3, 4, 5, 6];
      lines.forEach((_, index) => {
        setTimeout(() => {
          setVisibleLines(prev => [...prev, index]);
        }, 500 + index * 400);
      });
    }
  }, [isUnfolded]);

  const letterLines = [
    'My Dearest Sai,',
    '',
    'I write this with a heavy heart, knowing that I have caused you pain. For that, I am truly sorry.',
    'You are the light that brightens my darkest days, the warmth that fills my coldest nights.',
    'I promise to cherish every moment with you, to learn from my mistakes, and to love you more with each passing day.',
    '',
    'Forever Yours,',
  ];

  return (
    <div ref={letterRef} className="relative">
      {/* Ambient Light Effect */}
      <div className="absolute -inset-10 bg-gradient-to-br from-amber-200/30 via-rose-200/30 to-pink-200/30 blur-3xl animate-pulse-slow" />

      {/* Letter Container */}
      <div
        className={`relative bg-gradient-to-br from-amber-50 to-rose-50 rounded-lg shadow-2xl p-8 md:p-12 transform transition-all duration-1000 ${
          isUnfolded ? 'scale-100 rotate-0' : 'scale-95 rotate-2'
        }`}
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 100px rgba(244, 63, 94, 0.1)',
        }}
      >
        {/* Paper Texture */}
        <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1IiBoZWlnaHQ9IjUiPgo8cmVjdCB3aWR0aD0iNSIgaGVpZ2h0PSI1IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNjY2MiLz4KPC9zdmc+')] rounded-lg" />

        {/* Letter Content */}
        <div className="relative space-y-4">
          {letterLines.map((line, index) => (
            <p
              key={index}
              className={`text-lg md:text-xl text-gray-700 font-serif transition-all duration-700 ${
                line === 'My Dearest Sai,' || line === 'Forever Yours,'
                  ? 'italic text-rose-600'
                  : ''
              } ${
                visibleLines.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {line}
            </p>
          ))}

          {/* Signature */}
          {visibleLines.includes(6) && (
            <div className="mt-8 text-right">
              <span className="text-2xl md:text-3xl italic text-rose-500 font-serif animate-fade-in-up">
                With All My Love
              </span>
            </div>
          )}
        </div>

        {/* Decorative Corner */}
        <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-rose-300/50 rounded-tr-lg" />
        <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-rose-300/50 rounded-bl-lg" />
      </div>
    </div>
  );
}

// Memories Section Component
function MemoriesSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const cards = [0, 1, 2, 3, 4, 5];
            cards.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards(prev => [...prev, index]);
              }, index * 300);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const memories = [
    {
      image: img1,
      label: 'Our happiest moment',
      rotation: '-3deg',
    },
    {
      image: img2,
      label: 'My favorite smile',
      rotation: '2deg',
    },
    {
      image: img3,
      label: 'A memory I\'ll never forget',
      rotation: '-2deg',
    },
    {
      image: img4,
      label: 'Forever in my heart',
      rotation: '3deg',
    },
    {
      image: img5,
      label: 'Our beautiful journey',
      rotation: '-1deg',
    },
    {
      image: img6,
      label: 'Love of my life',
      rotation: '2deg',
    },
  ];

  return (
    <div ref={sectionRef} className="px-6">
      <h2 className="text-4xl md:text-5xl font-serif text-center text-gray-700 mb-16">
        Our Memories
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {memories.map((memory, index) => (
          <div
            key={index}
            className={`group relative transition-all duration-700 ${
              visibleCards.includes(index)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-20'
            }`}
            style={{
              transform: `rotate(${memory.rotation})`,
              transitionDelay: `${index * 100}ms`,
            }}
          >
            {/* Polaroid Card */}
            <div className="relative bg-white p-3 pb-12 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-rotate-0 cursor-pointer">
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-rose-300 via-pink-300 to-amber-300 rounded-lg blur opacity-0 group-hover:opacity-50 transition-opacity duration-500" />

              {/* Image */}
              <div className="relative overflow-hidden rounded">
                <img
                  src={memory.image}
                  alt={memory.label}
                  className="w-full h-48 md:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Label */}
              <p className="absolute bottom-3 left-0 right-0 text-center text-gray-600 font-serif italic text-sm">
                {memory.label}
              </p>

              {/* Heartbeat Animation */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Heart className="text-rose-500 animate-heartbeat" size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Proposal Section Component
function ProposalSection() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const lines = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
            lines.forEach((_, index) => {
              setTimeout(() => {
                setVisibleLines(prev => [...prev, index]);
              }, index * 600);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const proposalLines = [
    { text: 'Sai... if my heart is a system, you are its constant source voltage that keeps everything alive and stable.', highlight: false },
    { text: 'You are the perfect low-resistance conductor through which my feelings flow without any loss or blockage.', highlight: false },
    { text: 'Before you, my life was like an open circuit — disconnected, unstable, and incomplete.', highlight: false },
    { text: 'But with you, everything became a perfectly closed loop where love flows endlessly.', highlight: false },
    { text: 'You are my ground reference, keeping me emotionally stable when everything else fluctuates.', highlight: false },
    { text: 'If love had resistance, you would be zero ohms for me — nothing can stop my feelings for you.', highlight: false },
    { text: 'You regulate my emotional system like a perfect voltage controller, keeping me balanced in every situation.', highlight: false },
    { text: 'You are the main core of my emotional circuit design, everything in me is connected to you.', highlight: false },
    { text: 'Without you, my life feels like a system without synchronization, no frequency, no stability.', highlight: false },
    { text: 'Sai... will you marry me?', highlight: true },
  ];

  return (
    <div ref={sectionRef} className="text-center">
      {/* Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-radial from-rose-300/20 via-transparent to-transparent animate-pulse-slow" />

      <div className="space-y-8">
        {proposalLines.map((line, index) => (
          <div
            key={index}
            className={`transition-all duration-1000 ${
              visibleLines.includes(index)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <p
              className={`text-xl md:text-2xl font-light px-6 py-4 inline-block rounded-2xl ${
                line.highlight
                  ? 'text-3xl md:text-4xl font-serif bg-gradient-to-r from-rose-500 to-pink-500 text-white px-12 py-6 shadow-2xl animate-glow-intense'
                  : 'text-gray-700 bg-white/30 backdrop-blur-sm border border-white/40'
              }`}
            >
              {line.text}
              {line.highlight && (
                <Heart className="inline-block ml-4 animate-heartbeat" size={40} />
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Final Glow Effect */}
      {visibleLines.includes(9) && (
        <div className="mt-16 animate-fade-in-up">
          <div className="inline-block p-8 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full shadow-2xl animate-pulse-slow">
            <Heart className="text-white" size={60} fill="white" />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
