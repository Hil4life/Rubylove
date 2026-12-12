
import { useState, useRef } from 'react';

import {
  Heart,
  Sparkles,
  ArrowDown,
  Flower2,
  Music2,
  X,
  Camera,
  Play,
  Pause,
} from 'lucide-react';

import './App.css';

function App() {
  const [envelopeShown, setEnvelopeShown] = useState(false);
  const [opened, setOpened] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  // OUR THREE MEMORIES
  const memories = [
    {
      image: '/images/memories/memory1.png',
      title: 'A moment to remember',
      description: 'One of the little moments that means so much.',
    },
    {
      image: '/images/memories/memory2.png',
      title: 'Our little memories',
      description: 'Some memories deserve to last forever.',
    },
    {
      image: '/images/memories/memory3.png',
      title: 'My favourite person',
      description: 'Every picture tells a little part of our story.',
    },
  ];

  // SHOW THE ENVELOPE
  function openLetter() {
    setEnvelopeShown(true);
  }

  // OPEN THE ENVELOPE AND REVEAL THE LETTER
  async function revealLetter() {
    setEnvelopeShown(false);
    setOpened(true);

    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        setIsPlaying(false);
      }
    }
  }

  // PLAY OR PAUSE MUSIC
  async function toggleMusic() {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        setIsPlaying(false);
      }
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }

  // CLOSE THE LETTER
  function closeLetter() {
    setOpened(false);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setIsPlaying(false);
  }

  return (
    <main className="website">

      {/* BACKGROUND GLOW */}
      <div className="ambient-glow"></div>

      {/* FALLING PETALS */}
      <div className="petals">
        {Array.from({ length: 22 }).map((_, i) => (
          <span
            key={i}
            className="petal"
            style={{
              left: `${(i * 17) % 100}%`,
              animationDelay: `${(i % 7) * -2}s`,
              animationDuration: `${10 + (i % 6)}s`,
            }}
          />
        ))}
      </div>

      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="logo">
          D <Heart size={15} fill="currentColor" /> R
        </div>

        <span className="nav-caption">
          A LITTLE SOMETHING FOR YOU
        </span>
      </nav>

      {/* HOMEPAGE HERO */}
      <section className="hero">

        <div className="hero-content">

          <span className="eyebrow">
            <Sparkles size={14} />
            A LITTLE SOMETHING FOR YOU
            <Sparkles size={14} />
          </span>

          <h1>
            Some people
            <br />
            come into our lives
            <br />
            <span>unexpectedly.</span>
          </h1>

          <p className="hero-description">
            And somehow, they become our favourite
            part of every day.
          </p>

          <div className="hero-divider">
            <span></span>
            <Heart size={17} fill="currentColor" />
            <span></span>
          </div>

          <p className="hero-intro">
            Ruby, this little space was created to
            remind you just how special you are to me.
          </p>

          <button
            className="open-letter-btn"
            onClick={openLetter}
          >
            <Heart size={17} fill="currentColor" />
            Open Your Letter
            <ArrowDown size={17} />
          </button>

          <p className="scroll-note">
            MADE WITH LOVE, JUST FOR YOU
          </p>

        </div>

        {/* PHONE MOCKUP */}
        <div className="phone-area">

          <div className="phone-glow"></div>

          <div className="phone-mockup">

            <div className="phone-notch"></div>

            <div className="phone-screen">

              <div className="phone-status">
                <span>9:41</span>
                <span>● ● ●</span>
              </div>

              <div className="phone-header">
                <span>DANNY'S NOTE</span>
                <Heart size={17} fill="currentColor" />
              </div>

              <div className="phone-main">

                <span className="phone-small-text">
                  TO MY FAVOURITE PERSON
                </span>

                <h2>
                  Hey,
                  <br />
                  beautiful
                  <span>Ruby.</span>
                </h2>

                <div className="phone-heart">
                  <Heart size={34} fill="currentColor" />
                </div>

                <p>
                  I never expected a game to bring
                  someone like you into my life.
                </p>

                <p>
                  But here we are, creating little
                  memories I never want to forget.
                </p>

                <div className="phone-separator">
                  <span></span>
                  <Heart size={12} fill="currentColor" />
                  <span></span>
                </div>

                <div className="phone-footer-note">
                  <span>ALWAYS REMEMBER</span>
                  <strong>You are special to me.</strong>
                </div>

              </div>

              <div className="phone-bottom">
                <span></span>
              </div>

            </div>

          </div>

          <div className="phone-floating-heart heart-one">
            <Heart fill="currentColor" size={19} />
          </div>

          <div className="phone-floating-heart heart-two">
            <Sparkles size={22} />
          </div>

        </div>

      </section>

      {/* MEMORIES GALLERY */}
      <section className="memories-section" id="memories">

        <div className="section-heading">

          <span className="eyebrow">
            <Camera size={14} />
            OUR LITTLE WORLD
          </span>

          <h2>
            Little moments,
            <span> lasting memories.</span>
          </h2>

          <p>
            Three little pieces of our story that
            I never want to forget.
          </p>

        </div>

        <div className="memories-grid">

          {memories.map((memory, index) => (
            <button
              className="memory-card"
              key={memory.image}
              onClick={() => setSelectedImage(memory)}
              aria-label={`View ${memory.title}`}
            >

              <div className="memory-image-wrapper">

                <img
                  src={memory.image}
                  alt={memory.title}
                  className="memory-image"
                />

                <div className="memory-overlay">
                  <Heart size={24} fill="currentColor" />
                </div>

              </div>

              <div className="memory-caption">

                <span>MEMORY 0{index + 1}</span>

                <h3>{memory.title}</h3>

                <p>{memory.description}</p>

              </div>

            </button>
          ))}

        </div>

      </section>

      {/* ENVELOPE INTRO */}
      {envelopeShown && (
        <div className="envelope-overlay">

          <div className="envelope-content">

            <span className="envelope-caption">
              YOU HAVE A LITTLE MESSAGE
            </span>

            <div className="envelope">

              <div className="envelope-back"></div>

              <div className="envelope-letter">
                <Heart size={27} fill="currentColor" />
                <p>A little something</p>
                <span>for Ruby</span>
              </div>

              <div className="envelope-front"></div>

              <div className="envelope-flap"></div>

              <button
                className="wax-seal"
                onClick={revealLetter}
                aria-label="Open your letter"
              >
                <Heart size={27} fill="currentColor" />
              </button>

            </div>

            <h2>
              A letter for <span>you.</span>
            </h2>

            <p className="envelope-instruction">
              Made with love, from Danny.
              <br />
              Tap the heart to open.
            </p>

            <button
              className="envelope-close"
              onClick={() => setEnvelopeShown(false)}
            >
              Maybe later
            </button>

          </div>

        </div>
      )}

      {/* LOVE LETTER */}
      {opened && (
        <div className="letter-overlay">

          <div className="letter-paper">

            <button
              className="close-letter"
              onClick={closeLetter}
              aria-label="Close letter"
            >
              <X size={21} />
            </button>

            <div className="letter-decoration">
              <Heart size={25} fill="currentColor" />
            </div>

            <span className="letter-label">
              A LETTER FROM DANNY
            </span>

            <h2>My Dearest Ruby,</h2>

            <div className="letter-divider">
              <span></span>
              <Heart size={14} fill="currentColor" />
              <span></span>
            </div>

            <div className="letter-body">

              <p>
                If someone had told me that a game
                like OneState would lead me to someone
                as wonderful as you, I probably
                wouldn't have believed them.
              </p>

              <p>
                But life has its own beautiful way of
                surprising us. What started as a simple
                meeting became something I never expected.
              </p>

              <p>
                Somewhere between the conversations,
                the laughter and all those little moments,
                you became someone genuinely special
                to me.
              </p>

              <p>
                I don't know what tomorrow holds, but
                I know that I am grateful our paths crossed.
                You have brought a sweetness into my life
                that I don't take for granted.
              </p>

              <p>
                I hope we keep making memories, sharing
                smiles and discovering more beautiful
                moments together.
              </p>

              <p className="letter-highlight">
                You were an unexpected surprise,
                and one I would choose all over again.
              </p>

            </div>

            {/* CUSTOM MUSIC PLAYER */}
            <div className="custom-music-player">

              <div className="music-artwork">
                <Heart size={24} fill="currentColor" />
              </div>

              <div className="music-information">

                <span>OUR LITTLE SOUNDTRACK</span>

                <strong>Snooze — SZA</strong>

                <div
                  className={`music-bars ${isPlaying ? 'playing' : ''}`}
                >
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>

              </div>

              <button
                className="music-toggle"
                onClick={toggleMusic}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
              >
                {isPlaying ? (
                  <Pause size={21} fill="currentColor" />
                ) : (
                  <Play size={21} fill="currentColor" />
                )}
              </button>

            </div>

            <div className="letter-signature">

              <span>With all my love,</span>

              <h3>Danny</h3>

              <Heart size={19} fill="currentColor" />

            </div>

            <div className="letter-bottom">
              MADE WITH LOVE, JUST FOR YOU
            </div>

          </div>

        </div>
      )}

      {/* IMAGE LIGHTBOX */}
      {selectedImage && (
        <div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
        >

          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <X size={25} />
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(event) => event.stopPropagation()}
          />

          <div className="lightbox-caption">
            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.description}</p>
          </div>

        </div>
      )}

      {/* BACKGROUND AUDIO */}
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

      {/* FOOTER */}
      <footer className="website-footer">

        <Heart size={17} fill="currentColor" />

        <p>Made with love for Ruby.</p>

        <span>
          SOME PEOPLE ARE WORTH EVERY PIXEL.
        </span>

      </footer>

    </main>
  );
}

export default App;
