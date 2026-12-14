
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
      image: '/images/memories/memory1.jpeg',
      title: 'A Little Moment',
      description: 'One of those moments I wish I could pause forever.',
    },
    {
      image: '/images/memories/memory2.png',
      title: 'My Favourite Smile',
      description: 'A smile that makes even ordinary days special.',
    },
    {
      image: '/images/memories/memory3.png',
      title: 'Us, Always',
      description: 'A memory I will always carry in my heart.',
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
              <p className="anniversary-message">
            Happy Anniversary baby, I love you more than these words can ever explain, Ruby ❤️🍒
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

            <h2>My Dearest Ruby, ❤️</h2>

            <div className="letter-divider">
              <span>♥</span>
            </div>

            <div className="letter-body">
              <p>
                Never in a million years did I think that a simple game would lead me to someone who would become such a special part of my life and heart.
              </p>

              <p>
                When we first met on OneState, I had no idea that meeting you would become the best thing that ever happened to me. What started as something so unexpected turned into something I never want to lose.
              </p>

              <p>
                Somewhere between our endless conversations, our laughter, our arguments, and those nights when neither of us wanted to hang up, you became so much more than just someone I met through a game. You became my happiness, my comfort, my little baby, my adorable lovey. You are the only person I want to spend the rest of my life with.
              </p>

              <p>
                Ruby, I wish you could see yourself through my eyes, even for just a moment. Maybe then you would understand why you’re so precious to me, why your smile means so much, and even the smallest moments with you mean everything to me.
              </p>

              <p>
                I love hearing your voice. I love hearing your laughs. I love making you laugh. I love everything about you. Having you around me makes everything feel so complete inside.
              </p>

              <p>
                I know I’m not perfect, even when we fight and argue, and I may not always find the right words to express how deeply I feel about you, but please never doubt how much you mean to me and how much I love and adore you.
              </p>

              <p>
                I love every single moment with you. I love babying you and making you feel better during your difficult days. I love our silly conversations, the late-night calls, the sleepy goodnights, and the good mornings. I want to keep making memories with you and discovering more reasons to fall in love with you more and more every day.
              </p>

              <div className="letter-highlight">
                If I could go back to the day we first met, knowing everything I know now, I would still choose you. In a heartbeat. Every single time. ❤️
              </div>

              <p>
                This little website will never be enough to express everything I feel for you, but I hope whenever you open it, you’re reminded that somewhere in this world, there’s someone who thinks about you, misses you, cares deeply about you, and feels incredibly lucky to have met you.
              </p>

              <p>
                Thank you for being my unexpected blessing, my favorite person, and such a beautiful part of my life.
              </p>

              <p>
                I love you more than these words could ever explain, Ruby. ❤️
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
