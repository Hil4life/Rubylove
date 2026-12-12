
import { useState, useRef } from 'react';
import {
  Heart,
  Sparkles,
  ArrowDown,
  Flower2,
  X,
  Camera,
  Play,
  Pause,
} from 'lucide-react';

import './App.css';

function App() {
  const [opened, setOpened] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  const memories = [
    {
      image: '/images/memories/memory1.png',
      title: 'A Little Moment',
      description:
        'One of those moments I wish I could pause forever.',
    },
    {
      image: '/images/memories/memory2.png',
      title: 'My Favourite Smile',
      description:
        'A smile that makes even ordinary days special.',
    },
    {
      image: '/images/memories/memory3.png',
      title: 'Us, Always',
      description:
        'A memory I will always carry in my heart.',
    },
  ];

  async function openSurprise() {
    setOpened(true);

    if (audioRef.current) {
      try {
        audioRef.current.volume = 0.7;
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log('Music could not start:', error);
      }
    }
  }

  async function toggleMusic() {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log('Music could not start:', error);
      }
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }

  function closeLetter() {
    setOpened(false);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }

  return (
    <main className="website">
      <div className="ambient-glow"></div>

      {/* Floating petals */}
      <div className="petals">
        {Array.from({ length: 22 }).map((_, index) => (
          <span
            className="petal"
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${(index * 1.7) % 12}s`,
              animationDuration: `${10 + (index % 8)}s`,
            }}
          >
            ✿
          </span>
        ))}
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="brand">
          D <Heart size={15} fill="currentColor" /> R
        </div>

        <span className="nav-caption">
          A little something for Ruby
        </span>
      </nav>

      {/* Welcome section */}
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <Sparkles size={15} />
            MADE WITH LOVE
          </span>

          <h1>
            Some people come into our lives
            <span> unexpectedly.</span>
          </h1>

          <p className="hero-description">
            And somehow, without even trying,
            they become someone we never want
            to imagine life without.
          </p>

          <p className="hero-subtitle">
            Ruby, this little corner of the internet
            was made just for you.
          </p>

          <button
            className="open-letter-btn"
            onClick={openSurprise}
          >
            <Heart size={18} fill="currentColor" />
            Open My Surprise
            <Sparkles size={16} />
          </button>

          <span className="hero-note">
            A little song, a little story, and a lot of love.
          </span>

          <a href="#memories" className="scroll-link">
            <ArrowDown size={16} />
            Discover our memories
          </a>
        </div>

        {/* Phone mockup */}
        <div className="hero-visual">
          <div className="phone-glow"></div>

          <div className="phone-mockup">
            <div className="phone-notch"></div>

            <div className="phone-screen">
              <div className="phone-status">
                <span>9:41</span>
                <Heart size={14} fill="currentColor" />
              </div>

              <div className="phone-header">
                DANNY'S NOTE
              </div>

              <div className="phone-main">
                <span className="phone-eyebrow">
                  TO MY FAVOURITE PERSON
                </span>

                <div className="phone-heart">
                  <Heart size={42} fill="currentColor" />
                </div>

                <h2>Hey, beautiful Ruby.</h2>

                <p>
                  I never expected to find someone
                  as special as you through a simple
                  game. But somehow, here you are,
                  making ordinary moments feel
                  extraordinary.
                </p>

                <div className="phone-divider"></div>

                <span className="phone-special">
                  You are special to me.
                </span>
              </div>

              <div className="phone-bottom">
                <span>♥</span>
                A LITTLE SOMETHING FROM DANNY
              </div>
            </div>
          </div>

          <div className="floating-heart">
            <Heart fill="currentColor" />
          </div>
        </div>
      </section>

      {/* Memories gallery */}
      <section className="memories-section" id="memories">
        <div className="section-heading">
          <span className="eyebrow">
            <Camera size={15} />
            OUR LITTLE WORLD
          </span>

          <h2>
            Moments worth
            <span> keeping forever.</span>
          </h2>

          <p>
            Three little memories, each holding
            a piece of something special.
          </p>
        </div>

        <div className="memory-grid">
          {memories.map((memory, index) => (
            <button
              className="memory-card"
              key={memory.image}
              onClick={() => setSelectedImage(memory)}
              type="button"
            >
              <div className="memory-image-wrapper">
                <img
                  src={memory.image}
                  alt={memory.title}
                  className="memory-image"
                />

                <span className="memory-number">
                  0{index + 1}
                </span>
              </div>

              <div className="memory-caption">
                <h3>{memory.title}</h3>
                <p>{memory.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Closing message */}
      <section className="closing-section">
        <Flower2 size={30} />

        <h2>
          Some surprises are worth
          <span> opening.</span>
        </h2>

        <p>
          And some people are worth choosing,
          again and again.
        </p>

        <span className="closing-signature">
          Danny ♥
        </span>
      </section>

      {/* Image lightbox */}
      {selectedImage && (
        <div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
            type="button"
          >
            <X />
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(event) => event.stopPropagation()}
          />

          <h3>{selectedImage.title}</h3>
          <p>{selectedImage.description}</p>
        </div>
      )}

      {/* Love letter */}
      {opened && (
        <div className="letter-overlay">
          <div className="letter-paper">
            <button
              className="letter-close"
              onClick={closeLetter}
              aria-label="Close letter"
              type="button"
            >
              <X size={22} />
            </button>

            <div className="letter-decoration">
              <Heart fill="currentColor" size={25} />
            </div>

            <span className="letter-label">
              A LETTER FROM DANNY
            </span>

            <h2>My Dearest Ruby,</h2>

            <div className="letter-divider">
              <span>♥</span>
            </div>

            <div className="letter-body">
              <p>
                I never expected that a simple game
                would introduce me to someone as
                sweet and precious as you.
              </p>

              <p>
                When we first met on OneState,
                I had no idea that an ordinary
                moment would become the beginning
                of something so special.
              </p>

              <p>
                Somehow, through conversations,
                laughter, and all the little moments
                in between, you became someone
                I genuinely look forward to.
              </p>

              <p>
                I don't know if you realise just
                how much happiness your presence
                brings, but I hope you never doubt
                how special you are to me.
              </p>

              <p>
                This website is just a small way
                of reminding you that you are
                appreciated, cherished, and thought
                about more often than you know.
              </p>

              <div className="letter-highlight">
                You were an unexpected surprise,
                and one I would choose all over again.
              </div>

              <p>
                Thank you for being you, Ruby.
                Thank you for becoming one of my
                favourite unexpected parts of life.
              </p>
            </div>

            {/* Music player */}
            <div className="custom-music-player">
              <div className="music-artwork">
                <Heart fill="currentColor" size={23} />
              </div>

              <div className="music-details">
                <strong>Our Little Song</strong>
                <span>Snooze — SZA</span>

                <div className="music-bars">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>

              <button
                className="music-toggle"
                onClick={toggleMusic}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
                type="button"
              >
                {isPlaying ? (
                  <Pause size={20} />
                ) : (
                  <Play size={20} />
                )}
              </button>
            </div>

            <div className="letter-signature">
              With all my heart,
              <span>Danny</span>
            </div>

            <div className="letter-bottom">
              Made with love, just for you.
              <Heart size={13} fill="currentColor" />
            </div>
          </div>
        </div>
      )}

      {/* Background music */}
      <audio
        ref={audioRef}
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source
          src="/music/our-song.mp3"
          type="audio/mpeg"
        />
        Your browser does not support audio.
      </audio>

      {/* Footer */}
      <footer className="footer">
        <p>
          Crafted with love for Ruby
          <Heart size={13} fill="currentColor" />
        </p>
      </footer>
    </main>
  );
}

export default App;
