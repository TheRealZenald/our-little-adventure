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
    eyebrow: "Where it began",
    title: "The first little spark",
    clue: "Find the place where one cup turned into hours, and neither of us was ready to say goodbye.",
    memory: "I still remember thinking: I hope this never ends.",
    hint: "It smelled like roasted beans and new beginnings.",
    answers: ["coffee", "coffee shop", "cafe", "café"],
  },
  {
    number: "02",
    eyebrow: "Our favorite view",
    title: "The world stood still",
    clue: "Where did we watch the sky change color while the rest of the city carried on without us?",
    memory: "That sunset was beautiful. You were better.",
    hint: "Think water, a well-worn path, and our favorite bench.",
    answers: ["river", "riverside", "park", "river park"],
  },
  {
    number: "03",
    eyebrow: "A quiet chapter",
    title: "Between the lines",
    clue: "Look for the place where you chose a story for me—and somehow made it feel like a love letter.",
    memory: "You always seem to find the words I didn’t know I needed.",
    hint: "There are shelves, paper, and far too many books to choose from.",
    answers: ["bookstore", "book shop", "bookshop", "book store"],
  },
  {
    number: "04",
    eyebrow: "One perfect night",
    title: "The scene I replay",
    clue: "Where did we sit in the dark, share something sweet, and miss half the story talking?",
    memory: "My favorite part wasn’t on the screen.",
    hint: "Big screen. Comfy seats. Your hand in mine.",
    answers: ["cinema", "movie theater", "movie theatre", "theater", "theatre", "movies"],
  },
];

function normalize(value: string) {
  return value
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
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
              I made you a tiny journey through the moments that became ours. Four places. Four memories. One final surprise.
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
              Every clue led to a place I love. Every place led me back to you.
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
                <p className="signature">Forever yours, <span>♥</span></p>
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
