"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Clue = {
  number: string;
  eyebrow: string;
  title: string;
  clue: string;
  memory: string;
  hint: string;
  answers: string[];
};

const clues: Clue[] = [
  {
    number: "01",
    eyebrow: "Our comfort order",
    title: "The one we always share",
    clue: "What food do we always end up ordering together?",
    memory: "Somehow, it always tastes better when we’re sharing it.",
    hint: "Crispy, cheesy, covered in gravy—and very Canadian.",
    answers: ["poutine"],
  },
  {
    number: "02",
    eyebrow: "Our first real date",
    title: "Where our story started",
    clue: "Where did we go on our first official date?",
    memory: "It felt like an ordinary outing—until it became one of my favorite beginnings.",
    hint: "We wandered past shops, then stopped at the restaurant with the red bird.",
    answers: ["mall", "red robin", "red robins", "red robin's", "mall red robin", "mall red robins", "mall, red robins"],
  },
  {
    number: "03",
    eyebrow: "A little closer",
    title: "The first time our hands met",
    clue: "Where did we first hold hands?",
    memory: "Such a small moment—and somehow it changed everything.",
    hint: "A green place whose name begins with a hill.",
    answers: ["hillside park", "hillside"],
  },
  {
    number: "04",
    eyebrow: "Something to hold",
    title: "My first little gift to you",
    clue: "What was the first gift I gave you?",
    memory: "A tiny reminder that I was already thinking about you.",
    hint: "Soft, whiskered, and never needs feeding.",
    answers: ["cat stuffy", "cat plush", "cat plushie", "stuffed cat", "cat stuffed animal"],
  },
  {
    number: "05",
    eyebrow: "Made together",
    title: "Love in the kitchen",
    clue: "What was the first meal we cooked together?",
    memory: "A little messy, a little sweet, and completely ours.",
    hint: "It was pink, fruity, and definitely closer to dessert than dinner.",
    answers: ["strawberry cake", "strawberry shortcake", "cake"],
  },
  {
    number: "06",
    eyebrow: "Our first celebration",
    title: "A day made for love",
    clue: "What was the first holiday or special occasion we celebrated together?",
    memory: "The calendar gave it a name. You gave it meaning.",
    hint: "Hearts, flowers, and the sweetest day in February.",
    answers: ["valentines", "valentine's", "valentines day", "valentine's day", "valentine day"],
  },
  {
    number: "07",
    eyebrow: "The day we became us",
    title: "Our favorite date",
    clue: "What exact date did our relationship officially begin?",
    memory: "The day the two of us became something worth celebrating forever.",
    hint: "The fourth month, right in the middle, in 2025.",
    answers: ["april 15 2025", "april 15th 2025", "april 15, 2025", "04/15/2025", "4/15/2025", "04/15/25", "4/15/25", "2025-04-15"],
  },
  {
    number: "08",
    eyebrow: "Worth returning to",
    title: "Our repeat favorite",
    clue: "What was the first restaurant we returned to more than once?",
    memory: "Good food brought us back. Being together made it special.",
    hint: "Its name sounds like a stylish club for desert plants.",
    answers: ["cactus club", "cactusclub", "cactus club cafe", "cactus club café"],
  },
  {
    number: "09",
    eyebrow: "The moment I knew",
    title: "When my heart chose you",
    clue: "What were you doing when I fell in love with you?",
    memory: "You weren’t trying to be perfect. You were simply being you—and I was gone.",
    hint: "There was music, movement, and one very furry dance partner.",
    answers: ["dancing with a cat", "dancing with the cat", "dancing and holding a cat", "dancing with cat"],
  },
  {
    number: "10",
    eyebrow: "The easiest answer",
    title: "The words at the heart of us",
    clue: "What three words do I never get tired of saying to you?",
    memory: "Yesterday, today, tomorrow—and every day after that.",
    hint: "Eight letters. Three words. Everything I feel for you.",
    answers: ["i love you", "love you", "i luv you"],
  },
];

function normalize(value: string) {
  return value
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [showLetter, setShowLetter] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const complete = step === clues.length;

  useEffect(() => {
    if (started && !complete) inputRef.current?.focus();
  }, [started, step, complete]);

  function begin() {
    setStarted(true);
  }

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!answer.trim() || complete) return;

    const guess = normalize(answer);
    const accepted = clues[step].answers.some((item) => normalize(item) === guess);

    if (!accepted) {
      setStatus("error");
      return;
    }

    setStatus("success");
    window.setTimeout(() => {
      setStep((current) => current + 1);
      setAnswer("");
      setShowHint(false);
      setStatus("idle");
    }, 850);
  }

  return (
    <main className="experience-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Our little adventure, home">
          <span aria-hidden="true">♥</span>
          <span>ours, always</span>
        </a>
        {started && (
          <div className="header-progress" aria-label={`${Math.min(step, clues.length)} of ${clues.length} clues found`}>
            <span>{String(Math.min(step, clues.length)).padStart(2, "0")}</span>
            <i aria-hidden="true" />
            <span>{String(clues.length).padStart(2, "0")}</span>
          </div>
        )}
      </header>

      <section id="top" className={`stage ${started ? "stage-started" : ""}`}>
        {!started ? (
          <div className="intro-card">
            <div className="seal" aria-hidden="true">
              <span>♥</span>
            </div>
            <p className="kicker">A little adventure for my favorite person</p>
            <h1>Every place is better <em>with you.</em></h1>
            <p className="intro-copy">
              I made you a tiny journey through the moments that became ours. Ten memories. Ten little pieces of us. One final surprise.
            </p>
            <button className="primary-button" type="button" onClick={begin}>
              <span>Begin our story</span>
              <span className="button-arrow" aria-hidden="true">↗</span>
            </button>
            <p className="tiny-note">Take your time, love. The memories are the best part.</p>
          </div>
        ) : complete ? (
          <div className="final-card">
            <div className="celebration" aria-hidden="true">
              <span>✦</span><span>♥</span><span>✧</span><span>♥</span><span>✦</span>
            </div>
            <p className="kicker">You found every piece</p>
            <h1>But my favorite place is still <em>wherever you are.</em></h1>
            <p className="intro-copy">
              Every clue led to a memory I love. Every memory led me back to you.
            </p>

            {!showLetter ? (
              <button className="primary-button" type="button" onClick={() => setShowLetter(true)}>
                <span>Open your final note</span>
                <span className="button-heart" aria-hidden="true">♥</span>
              </button>
            ) : (
              <div className="love-letter" role="region" aria-label="Your love letter">
                <p>My love,</p>
                <p>
                  Thank you for turning ordinary days into the memories I never want to forget. I would choose every first date, every long walk, every wrong turn, and every quiet moment with you—all over again.
                </p>
                <p>
                  This little hunt may be over, but I hope our adventure is only just beginning.
                </p>
                <p className="signature">Forever yours, Daniel <span>♥</span></p>
              </div>
            )}
          </div>
        ) : (
          <div className="clue-layout">
            <div className="clue-rail" aria-hidden="true">
              {clues.map((clue, index) => (
                <span key={clue.number} className={index < step ? "done" : index === step ? "active" : ""}>
                  {index < step ? "✓" : clue.number}
                </span>
              ))}
            </div>

            <article className="clue-card" key={step}>
              <div className="clue-heading">
                <div>
                  <p className="clue-number">Clue {clues[step].number}</p>
                  <p className="clue-eyebrow">{clues[step].eyebrow}</p>
                </div>
                <span className="mini-heart" aria-hidden="true">♥</span>
              </div>

              <h2>{clues[step].title}</h2>
              <p className="clue-copy">{clues[step].clue}</p>

              <blockquote>
                <span aria-hidden="true">“</span>
                {clues[step].memory}
              </blockquote>

              <form onSubmit={checkAnswer} noValidate>
                <label htmlFor="place-answer">Which place am I thinking of?</label>
                <div className={`answer-field ${status}`}>
                  <input
                    ref={inputRef}
                    id="place-answer"
                    type="text"
                    value={answer}
                    onChange={(event) => {
                      setAnswer(event.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="Type the place..."
                    autoComplete="off"
                    enterKeyHint="go"
                    aria-describedby="answer-feedback"
                  />
                  <button type="submit" aria-label="Check answer" disabled={!answer.trim() || status === "success"}>
                    {status === "success" ? "✓" : "→"}
                  </button>
                </div>
                <p id="answer-feedback" className={`feedback ${status}`} aria-live="polite">
                  {status === "error" && "Not quite, my love. Try the hint below."}
                  {status === "success" && "That’s the one. You remembered ♥"}
                </p>
              </form>

              <button className="hint-button" type="button" onClick={() => setShowHint((visible) => !visible)} aria-expanded={showHint}>
                <span aria-hidden="true">✦</span>
                {showHint ? "Hide the little hint" : "Need a little hint?"}
              </button>
              {showHint && <p className="hint-copy">{clues[step].hint}</p>}
            </article>
          </div>
        )}
      </section>

      <footer>
        <span>Made with love</span>
        <span aria-hidden="true">·</span>
        <span>for us</span>
      </footer>
    </main>
  );
}
