import { useMemo, useState } from 'react';
import moodsData from './data/moods.json';
import foodsData from './data/foods.json';
import { config } from './config';
import type { Food, Mood } from './types';

const moods = moodsData as Mood[];
const foods = foodsData as Food[];

export default function App() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);

  const generatedMessage = useMemo(() => {
    if (!selectedMood || !selectedFood) return '';
    return selectedMood.message.replaceAll('{food}', selectedFood.name.toLowerCase());
  }, [selectedMood, selectedFood]);

  const whatsappReady = /^\d{8,15}$/.test(config.whatsappNumber);

  function chooseMood(mood: Mood) {
    setSelectedMood(mood);
    setSelectedFood(null);
  }

  function sendToWhatsApp() {
    if (!whatsappReady) {
      window.alert('Please set your WhatsApp number in src/config.ts first.');
      return;
    }

    const url = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(generatedMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function startOver() {
    setSelectedMood(null);
    setSelectedFood(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="page-shell relative mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-11">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar flex items-center justify-between">
        <a className="brand" href="/" aria-label="MoodBite home">
          <span className="brand-icon">♡</span>
          <span>moodbite</span>
        </a>
        <span className="top-note">a little something for your cravings</span>
      </header>

      <section className="hero relative text-center">
        <div className="eyebrow"><span /> MADE WITH A LITTLE EXTRA LOVE</div>
        <h1>Every mood<br />has a <em>flavor.</em></h1>
        <p className="hero-copy">
          Tell me how you're feeling, pick what sounds yummy, and I'll let your favorite person know. 💌
        </p>
        <div className="hero-doodle" aria-hidden="true">♡</div>
      </section>

      <section className="step-section">
        <div className="section-heading">
          <div className="step-number">01</div>
          <div>
            <p className="overline">FIRST THINGS FIRST</p>
            <h2>How are you feeling, baby?</h2>
            <p className="section-subtitle">Pick the mood that feels most like you right now.</p>
          </div>
        </div>

        <div className="mood-grid grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {moods.map((mood) => (
            <button
              key={mood.id}
              type="button"
              className={`mood-card group rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-soft-rose focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moodbite-blush${selectedMood?.id === mood.id ? ' active' : ''}`}
              onClick={() => chooseMood(mood)}
              aria-pressed={selectedMood?.id === mood.id}
            >
              <span className="mood-emoji">{mood.emoji}</span>
              <span className="mood-name">{mood.name}</span>
              <span className="mood-description">{mood.description}</span>
            </button>
          ))}
        </div>
      </section>

      {selectedMood && (
        <section className="step-section food-section">
          <div className="section-heading">
            <div className="step-number">02</div>
            <div>
              <p className="overline">LET'S FIND YOUR COMFORT FOOD</p>
              <h2>What are you craving?</h2>
              <p className="section-subtitle">
                Your mood is {selectedMood.emoji} {selectedMood.name.toLowerCase()}. Now pick something delicious.
              </p>
            </div>
          </div>

          <div className="food-grid grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {foods.map((food) => (
              <button
                key={food.id}
                type="button"
                className={`food-card group rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-soft-rose focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moodbite-blush${selectedFood?.id === food.id ? ' active' : ''}`}
                onClick={() => setSelectedFood(food)}
                aria-pressed={selectedFood?.id === food.id}
              >
                <span className="food-emoji">{food.emoji}</span>
                <span className="food-name">{food.name}</span>
                <span className="food-category">{food.category}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {selectedMood && selectedFood && (
        <section className="message-section rounded-3xl border border-rose-100 bg-white/90 p-5 shadow-soft-rose sm:p-7">
          <div className="message-top">
            <span className="message-heart">💌</span>
            <div>
              <p className="overline">A LITTLE MESSAGE FOR YOUR BABY</p>
              <h2>Here's what we'll tell them...</h2>
            </div>
          </div>

          <div className="message-preview">
            <div className="message-bubble">
              <p>{generatedMessage}</p>
              <span className="message-time">just now <span>♡</span></span>
            </div>
          </div>

          <button className="whatsapp-button flex w-full max-w-[390px] items-center justify-center rounded-2xl transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-200" type="button" onClick={sendToWhatsApp}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.09.55 4.13 1.6 5.93L.12 24l6.34-1.66a11.9 11.9 0 0 0 5.64 1.43h.01c6.55 0 11.88-5.33 11.89-11.88a11.82 11.82 0 0 0-3.48-8.41ZM12.11 21.75a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.52-5.23c0-5.47 4.45-9.92 9.93-9.92a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.03c0 5.47-4.45 9.92-9.92 9.92Zm5.45-7.43c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
            </svg>
            Send to {config.recipientName}
            <span className="button-arrow">↗</span>
          </button>
          <p className="send-note">WhatsApp will open with your message ready. Just tap send! 💚</p>

          {!whatsappReady && (
            <p className="config-warning">
              Set your WhatsApp number in <code>src/config.ts</code> before using the send button.
            </p>
          )}

          <button className="start-over" type="button" onClick={startOver}>← Start over</button>
        </section>
      )}

      <footer>
        <p>Made with <span>♥</span> for someone special.</p>
        <small>MOODBITE · EVERY MOOD HAS A FLAVOR</small>
      </footer>
    </main>
  );
}
