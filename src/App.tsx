import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Music, Music2, ChevronRight, ChevronLeft, Sparkles, Coffee, Moon, Sun } from 'lucide-react';

export default function App() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const cards = [
    {
      title: "Siapa ya yang hari ini lagi red day? 🤔",
      content: "Oh no... kasian banget princess aku satu ini. Pasti perutnya lagi gak enak ya? 🥺",
      gif: "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmU2NzEybHJ5cjJ3ZmZ2Njg3eHFnZjAzMTZ5Y2JiaXpndzVtN3I2MyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ng6NcNAvohN6M/giphy.gif",
      color: "bg-rose-100"
    },
    {
      title: "My Princess digituin? Nono! 😤",
      content: "Jangan sedih ya, red day itu wajar kok. Itu tandanya tubuh Berlin lagi bekerja keras. Hebat banget bisa nahan sakitnya! ❤️",
      gif: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExb3ZiNXBtdHVqY3Z3bGN2YmRqOHRzbnhsNm95ZnFmemlpcGppdXJwOSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/wctV7KMYwgLGo/giphy.gif",
      color: "bg-pink-100"
    },
    {
      title: "Kenapa sih harus sakit? 🧐",
      content: "Jadi, pas red day itu rahim lagi kontraksi buat ngeluarin lapisannya. Makanya rasanya kram-kram gimana gitu. Tapi sans aing ada solusi!",
      gif: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbDVqbHE4ZDc5aWh5YTN5dXRzZzZybnB2OWg4czE2dXllZzdkNGlrdSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/EwKe1XdABwk2yvTyQt/giphy.gif",
      color: "bg-orange-100"
    },
    {
      title: "Makan Pisang! 🍌",
      content: "Pisang itu kaya akan potasium dan vitamin B6 yang bisa bantu ngurangin kram perut dan kembung. Jadi jangan lupa makan pisang!! 🍌✨",
      gif: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExOWYzZzlreXhmbmVjN2c2d2sweGd0cnc2bGF4NnVwZHpxbWo2ZWtrdCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/B915A957OhyXhnuKHH/giphy.gif",
      color: "bg-yellow-100"
    },
    {
      title: "I meow U",
      content: "Istirahat yang cukup ya, jangan capek-capek. Kalau butuh apa-apa bilang aku. Semangat terus princess!!!",
      gif: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZHRxdmpjamM0Y2c1NG55Mngwd2txc2NjNzBmcWhiMHl6eDB1dHNqZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/eUn3BS56KYXS1wiVEU/giphy.gif",
      color: "bg-red-100"
    },
    {
      title: "Kabari aku ya! ",
      content: "Kalo ada apa apa chat orang ganteng aja(gw)",
      gif: "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHh5ODN0MzBsbHEzMXd2bzJvOHFhbzE3ejM5NHc0bDV6aDZ5ems4dSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/G3Wlf3go9Mi5TKxcUR/giphy.gif",
      color: "bg-green-100",
      isLast: true
    }
  ];

  const [currentCard, setCurrentCard] = useState(0);
  const [hearts, setHearts] = useState<{ id: number; left: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev.slice(-15),
        {
          id: Date.now(),
          left: Math.random() * 100,
          duration: 3 + Math.random() * 4,
          size: 15 + Math.random() * 25
        }
      ]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const attemptPlay = () => {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    attemptPlay();
    // Also try to play on any click if it was blocked
    window.addEventListener('click', attemptPlay, { once: true });
    return () => window.removeEventListener('click', attemptPlay);
  }, []);

  return (
    <div className="min-h-screen romantic-gradient flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Floating Hearts Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <AnimatePresence>
          {hearts.map(heart => (
            <motion.div
              key={heart.id}
              initial={{ y: '110vh', x: `${heart.left}vw`, opacity: 0, scale: 0 }}
              animate={{ y: '-10vh', opacity: [0, 1, 1, 0], scale: [0, 1, 1, 0.5] }}
              exit={{ opacity: 0 }}
              transition={{ duration: heart.duration, ease: "linear" }}
              className="absolute text-rose-300"
              style={{ fontSize: heart.size }}
            >
              ❤️
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Background Elements */}
      <div className="absolute top-10 left-10 opacity-20 animate-pulse">
        <Heart size={48} className="text-rose-400" fill="currentColor" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20 animate-bounce">
        <Sparkles size={40} className="text-yellow-400" />
      </div>
      <div className="absolute top-1/4 right-1/4 opacity-10">
        <Heart size={120} className="text-rose-200" fill="currentColor" />
      </div>

      {/* Music Toggle */}
      <button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 p-3 rounded-full glass shadow-lg text-rose-500 hover:scale-110 transition-transform"
      >
        {isPlaying ? <Music2 className="animate-spin-slow" /> : <Music />}
      </button>

      <audio
        ref={audioRef}
        loop
        autoPlay
        src="/music.mp3"
      />

      <AnimatePresence mode="wait">
        {step === 0 ? (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="text-center z-10"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-8"
            >
              <img
                src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExbDF5NzhmbHhtMGloamQ5NnJpcGoxanhpNjBrODFremV0NHBxZjNreiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/12fWcohsEln5V6/giphy.gif"
                alt="Cute waving"
                className="w-48 h-48 mx-auto rounded-3xl shadow-xl border-4 border-white"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold text-rose-600 mb-4 tracking-tight">
              HAI BERLINN!
            </h1>
            <p className="text-xl text-rose-400 mb-8 font-medium">
              Ada somthings for u
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setStep(1);
                if (!isPlaying) toggleMusic();
              }}
              className="px-8 py-4 bg-rose-500 text-white rounded-full font-bold text-xl shadow-xl hover:bg-rose-600 transition-colors flex items-center gap-2 mx-auto"
            >
              Pencet Sini dong <ChevronRight />
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="cards"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full max-w-lg z-10"
          >
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCard}
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -90 }}
                  transition={{ duration: 0.5 }}
                  className={`${cards[currentCard].color} p-8 rounded-[2rem] shadow-2xl glass min-h-[450px] flex flex-col items-center justify-center text-center border-2 border-white/50`}
                >
                  <img
                    src={cards[currentCard].gif}
                    alt="Cute GIF"
                    className="w-40 h-40 mb-6 rounded-2xl shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <h2 className="text-3xl font-bold text-rose-700 mb-4">
                    {cards[currentCard].title}
                  </h2>
                  <p className="text-lg text-rose-600 leading-relaxed">
                    {cards[currentCard].content}
                  </p>
                  {cards[currentCard].isLast && (
                    <motion.a
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href="https://wa.me/6283156980314"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 px-6 py-3 bg-green-500 text-white rounded-full font-bold flex items-center gap-2 shadow-lg hover:bg-green-600 transition-colors"
                    >
                      Chat di WhatsApp 
                    </motion.a>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex justify-between mt-8 gap-4">
                <button
                  disabled={currentCard === 0}
                  onClick={() => setCurrentCard(prev => prev - 1)}
                  className={`p-4 rounded-full glass shadow-lg transition-all ${
                    currentCard === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 text-rose-500'
                  }`}
                >
                  <ChevronLeft size={32} />
                </button>
                
                <div className="flex items-center gap-2">
                  {cards.map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 rounded-full transition-all ${
                        currentCard === i ? 'w-8 bg-rose-500' : 'w-2 bg-rose-200'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => {
                    if (currentCard < cards.length - 1) {
                      setCurrentCard(prev => prev + 1);
                    } else {
                      setStep(0);
                      setCurrentCard(0);
                    }
                  }}
                  className="p-4 rounded-full glass shadow-lg hover:scale-110 text-rose-500 transition-all"
                >
                  {currentCard === cards.length - 1 ? <Sparkles size={32} /> : <ChevronRight size={32} />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="fixed bottom-6 text-rose-300 text-sm font-medium">
        From Yi chan
      </footer>
    </div>
  );
}
