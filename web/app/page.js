"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [lightsOn, setLightsOn] = useState(false);

  return (
    <div className={`${styles.page} ${lightsOn ? styles.day : styles.night}`}>
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>It?s Just a Dream</h1>
          <button
            className={styles.toggle}
            onClick={() => setLightsOn((v) => !v)}
            aria-pressed={lightsOn}
          >
            {lightsOn ? "Turn off the lights" : "Turn on the lights"}
          </button>
        </header>

        <section className={styles.story}>
          <Dialogue role="Child" text="Mommy, mommy, come and help me, please. I see a zombie. They?re so scary. I cannot sleep alone in the dark. I need you here, Mommy. Come to me, please." />
          <Dialogue role="Parent" text="Baby, baby, I?m here. Don?t worry. Turn on the lights. It?s nothing there, you see. Zombies don?t exist. They are not real. It was just a bad dream. Come back to sleep." />
          <MusicBreak />
          <Dialogue role="Child" text="Daddy, daddy, come and help me, please. I see a ghost there. It?s so scary. I cannot sleep alone in the dark. I need you here, Daddy. Come to me, please." />
          <Dialogue role="Parent" text="Baby, baby, I?m here. Don?t worry. Turn on the lights. There?s nothing there, you see. Ghosts don?t exist. They are not real. It was just a bad dream. Come back to sleep." />
          <MusicBreak />
          <Dialogue role="Parent" text="Baby, baby, I?m here. Don?t worry. Turn on the lights. It?s nothing, you see. Monsters aren?t real. It was just a bad dream. Come back to sleep." />
          <aside className={styles.note}>Look?</aside>
          <MusicBreak long />
        </section>

        <footer className={styles.footer}>Sweet dreams. You are safe.</footer>
      </main>
    </div>
  );
}

function Dialogue({ role, text }) {
  return (
    <div className={styles.dialogue}>
      <span className={styles.badge}>{role}</span>
      <p>{text}</p>
    </div>
  );
}

function MusicBreak({ long = false }) {
  return <div className={`${styles.music} ${long ? styles.musicLong : ""}`}>?</div>;
}
