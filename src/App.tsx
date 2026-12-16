import { useMemo, useState, useEffect, useRef } from 'react';
import moodsData from './data/moods.json';
import foodsData from './data/foods.json';
import type { Food, Mood } from './types';
import { Analytics } from "@vercel/analytics/react";

const moods = moodsData as Mood[];
const foods = foodsData as Food[];

export default function App() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [hasCopied, setHasCopied] = useState(false);
  const foodSectionRef = useRef<HTMLElement | null>(null);
  const messageSectionRef = useRef<HTMLElement | null>(null);

  const generatedMessage = useMemo(() => {
    if (!selectedMood || !selectedFood) return '';
    return selectedMood.message.replace(/\{food\}/g, selectedFood.name.toLowerCase());
  }, [selectedMood, selectedFood]);

  // Automatically scroll to food selection when a mood is selected
  useEffect(() => {
    if (selectedMood && foodSectionRef.current) {
      foodSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [selectedMood]);

  // Automatically scroll to message preview when a food is selected
  useEffect(() => {
    if (selectedMood && selectedFood && messageSectionRef.current) {
      messageSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [selectedFood, selectedMood]);

  function chooseMood(mood: Mood) {
    setSelectedMood(mood);
    setSelectedFood(null);
    setHasCopied(false);
    setCopyStatus('');
  }

  function openMessenger() {
    window.open(
      'https://www.messenger.com/',
      '_blank',
      'noopener,noreferrer'
    );
  }

  async function copyMessage() {
    if (!generatedMessage) return;

    // The Clipboard API requires a secure context (HTTPS or localhost) in most browsers.
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(generatedMessage);
      } else {
        // Fallback for browsers/environments where the Clipboard API is unavailable.
        const textArea = document.createElement('textarea');
        textArea.value = generatedMessage;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        textArea.style.pointerEvents = 'none';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        textArea.setSelectionRange(0, textArea.value.length);

        const copied = document.execCommand('copy');
        document.body.removeChild(textArea);

        if (!copied) throw new Error('Browser copy command was rejected');
      }

      setHasCopied(true);
      setCopyStatus('Message copied! You can now open Messenger. 💗');
    } catch (error) {
      console.error('Unable to copy MoodBite message:', error);
      setHasCopied(false);
      setCopyStatus(
        window.isSecureContext
          ? 'Your browser blocked clipboard access. Please allow clipboard permission and try again.'
          : 'Clipboard access requires HTTPS or localhost. Open MoodBite over HTTPS, or copy the message manually.'
      );
    }
  }

  function startOver() {
    setSelectedMood(null);
    setSelectedFood(null);
    setHasCopied(false);
    setCopyStatus('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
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
        <section ref={foodSectionRef} className="step-section food-section scroll-mt-6">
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
                onClick={() => {
                  setSelectedFood(food);
                  setHasCopied(false);
                  setCopyStatus('');
                }}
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
        <section ref={messageSectionRef} className="message-section scroll-mt-6 rounded-3xl border border-rose-100 bg-white/90 p-5 shadow-soft-rose sm:p-7">
          <div className="message-top">
            <span className="message-heart">💌</span>
            <div>
              <p className="overline">A LITTLE MESSAGE FOR YOUR BOYFRIEND</p>
              <h2>Here's what you want to tell your boyfriend.</h2>
            </div>
          </div>

          <div className="message-preview">
            <div className="message-bubble">
              <p>{generatedMessage}</p>
              <span className="message-time">just now <span>♡</span></span>
            </div>
          </div>

          <button
            className="mx-auto mt-3 flex w-full max-w-[390px] items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-white px-5 py-3 font-semibold text-rose-600 transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-100"
            type="button"
            onClick={copyMessage}
          >
            <span aria-hidden="true">📋</span>
            {hasCopied ? 'Copied! Copy Again' : 'Copy Message'}
          </button>
          {copyStatus && <p className="send-note" role="status" aria-live="polite">{copyStatus}</p>}

          <button
            className={`mx-auto text-white mt-3 px-6 py-4 bg-sky-500 flex w-full max-w-[390px] items-center justify-center rounded-2xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 ${hasCopied ? 'cursor-pointer hover:-translate-y-0.5' : 'cursor-not-allowed opacity-40 grayscale'}`}
            type="button"
            onClick={openMessenger}
            disabled={!hasCopied}
            aria-disabled={!hasCopied}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 fill-current">
              <path d="M12 2C6.48 2 2 6.15 2 11.27c0 2.91 1.48 5.49 3.79 7.18V22l3.46-1.9c.87.24 1.8.37 2.75.37 5.52 0 10-4.15 10-9.27S17.52 2 12 2Zm1.02 12.48-2.55-2.72-4.98 2.72 5.48-5.82 2.62 2.72 4.91-2.72-5.48 5.82Z" />
            </svg>
            Open Messenger
            <span className="button-arrow">↗</span>
          </button>
          <p className="send-note">{hasCopied ? 'Your message is copied! Open Messenger and paste it into your chat. 💙' : 'Copy your message first to unlock Messenger. 💗'}</p>

          <button className="start-over" type="button" onClick={startOver}>← Start over</button>
        </section>
      )}

      <footer>
        <p>Made with <span>♥</span> for someone special.</p>
        <small>MOODBITE · EVERY MOOD HAS A FLAVOR</small>
      </footer>
      <Analytics />
    </main>
  );
}