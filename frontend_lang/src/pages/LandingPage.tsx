import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CultureMascot } from '../components/CultureMascot';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Utensils,
  PlayCircle,
  Award,
  RefreshCw,
} from 'lucide-react';

interface PillarCard {
  id: string;
  title: string;
  jpTag: string;
  description: string;
  lessons: number;
  icon: React.ReactNode;
}

const JAPANESE_PILLARS: PillarCard[] = [
  {
    id: 'Language & JLPT',
    title: 'Language & JLPT N5',
    jpTag: '日本語',
    description: 'Master Hiragana, Katakana, essential Kanji, and natural sentence particles.',
    lessons: 5,
    icon: <BookOpen size={20} color="var(--orenji-primary)" />,
  },
  {
    id: 'Culinary & Washoku',
    title: 'Culinary & Washoku',
    jpTag: '和食',
    description: 'Navigate Tokyo izakayas, ramen ticket machines, and traditional dining etiquette.',
    lessons: 4,
    icon: <Utensils size={20} color="var(--orenji-primary)" />,
  },
  {
    id: 'Travel & Tokyo',
    title: 'Travel & Tokyo Transit',
    jpTag: '旅行',
    description: 'Ride the Shinkansen, use Suica cards, and speak politely at konbinis and shrines.',
    lessons: 3,
    icon: <Compass size={20} color="var(--orenji-primary)" />,
  },
  {
    id: 'Traditions & Etiquette',
    title: 'Manners & Omotenashi',
    jpTag: '礼儀',
    description: 'Understand bowing angles, onsen rules, tea ceremony, and everyday Keigo.',
    lessons: 3,
    icon: <Award size={20} color="var(--orenji-primary)" />,
  },
];

const AUTUMN_WORDS = [
  {
    kanji: '紅葉',
    speakText: 'もみじ',
    reading: 'もみじ • Momiji',
    meaning: 'Autumn crimson maple leaves',
    note: 'In Japan, viewing autumn leaves (Momijigari) is cherished just as deeply as spring sakura.',
  },
  {
    kanji: '木漏れ日',
    speakText: 'こもれび',
    reading: 'こもれび • Komorebi',
    meaning: 'Sunlight filtering through autumn trees',
    note: 'A poetic Japanese word with no single-word English equivalent.',
  },
  {
    kanji: '読書の秋',
    speakText: 'どくしょのあき',
    reading: 'どくしょのあき • Dokusho no Aki',
    meaning: 'Autumn, the season for reading & study',
    note: 'Crisp autumn evenings in Japan are traditionally celebrated as the best time to learn.',
  },
];

const HIRAGANA_SAMPLER = [
  { kana: 'あ', romaji: 'a', word: 'あき (Aki)', meaning: 'Autumn' },
  { kana: 'い', romaji: 'i', word: 'いぬ (Inu)', meaning: 'Dog' },
  { kana: 'う', romaji: 'u', word: 'うみ (Umi)', meaning: 'Ocean' },
  { kana: 'え', romaji: 'e', word: 'えき (Eki)', meaning: 'Station' },
  { kana: 'お', romaji: 'o', word: 'おちゃ (Ocha)', meaning: 'Green Tea' },
];

const CAT_GREETINGS = [
  'にゃん！ (Nyan!)',
  'ようこそ！ (Welcome!)',
  'がんばって！ (You got this!)',
  'すごい！ (Amazing!)',
];

const MomijiLeaf: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <svg
    className="momiji-leaf"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    style={style}
  >
    <path
      d="M12 2L14.2 8.2L20.5 6.8L16.5 11.8L21.5 15.5L15.2 15.8L16.2 21.5L12 17.5L7.8 21.5L8.8 15.8L2.5 15.5L7.5 11.8L3.5 6.8L9.8 8.2L12 2Z"
      fill="#EA580C"
      fillOpacity="0.22"
    />
  </svg>
);

export const LandingPage: React.FC = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [heroTab, setHeroTab] = useState<'word' | 'kana'>('word');
  const [selectedKana, setSelectedKana] = useState(0);
  const [catExcited, setCatExcited] = useState(false);
  const [catGreetingIdx, setCatGreetingIdx] = useState(0);
  const [showCatBubble, setShowCatBubble] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const [catTilt, setCatTilt] = useState({ rx: 0, ry: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; tx: string; ty: string; symbol: string }>>([]);
  const currentWord = AUTUMN_WORDS[wordIndex];
  const currentKana = HIRAGANA_SAMPLER[selectedKana];

  const triggerCatReaction = () => {
    setCatExcited(false);
    requestAnimationFrame(() => setCatExcited(true));
    setCatGreetingIdx((prev) => (prev + 1) % CAT_GREETINGS.length);
    setShowCatBubble(true);
    setPetCount((prev) => prev + 1);

    const symbols = ['🍁', '✨', '🧡', '🌸'];
    const burst = Array.from({ length: 6 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.4 - 0.2);
      const dist = 44 + Math.random() * 28;
      return {
        id: Date.now() + i,
        tx: `${Math.round(Math.cos(angle) * dist)}px`,
        ty: `${Math.round(Math.sin(angle) * dist - 14)}px`,
        symbol: symbols[i % symbols.length],
      };
    });
    setParticles(burst);
    setTimeout(() => setParticles([]), 760);
    setTimeout(() => setCatExcited(false), 700);
  };

  const handleCatPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCatTilt({ rx: Math.round(-y * 16), ry: Math.round(x * 16) });
  };

  const resetCatTilt = () => {
    setCatTilt({ rx: 0, ry: 0 });
    setShowCatBubble(false);
  };

  const cycleWord = () => {
    setWordIndex((prev) => (prev + 1) % AUTUMN_WORDS.length);
  };

  return (
    <div style={styles.page}>
      {/* Hero Section with Japanese Autumn (Momiji) Ambience */}
      <section style={styles.heroSection}>
        <div style={styles.heroBgLayer} aria-hidden="true">
          {/* Subtle Torii & Fuji Autumn Silhouette */}
          <svg
            style={styles.heroBackdropSvg}
            viewBox="0 0 800 320"
            fill="none"
          >
            <path
              d="M460 320L590 130L720 320H460Z"
              fill="#EA580C"
              fillOpacity="0.045"
            />
            <path
              d="M552 185L590 130L628 185L612 178L590 192L568 178L552 185Z"
              fill="#FFFFFF"
              fillOpacity="0.5"
            />
            <path
              d="M655 180H755M665 205H745M680 180V320M730 180V320"
              stroke="#EA580C"
              strokeOpacity="0.08"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>
          <MomijiLeaf style={{ top: '10%', left: '6%', animationDuration: '11s', animationDelay: '0s' }} />
          <MomijiLeaf style={{ top: '5%', left: '46%', animationDuration: '14s', animationDelay: '3s' }} />
          <MomijiLeaf style={{ top: '12%', right: '8%', animationDuration: '12s', animationDelay: '1.5s' }} />
        </div>

        <div style={styles.heroInner}>
          <div style={styles.heroTextCol} className="animate-fade-up hero-text-col">
            {/* Hanko-style Square Seal + Editorial Label (No Pill) */}
            <div style={styles.editorialTagRow} className="editorial-tag-row">
              <span style={styles.hankoSeal}>秋</span>
              <span style={styles.editorialLabel}>NYANTARO JAPANESE ACADEMY • 日本語</span>
            </div>

            <h1 style={styles.mainHeading}>
              Master Japanese Through{' '}
              <span style={{ color: 'var(--orenji-primary)' }}>Living Autumn Culture</span>
            </h1>

            <p style={styles.mainSub}>
              Step beyond boring flashcards. Learn real-world Japanese by diving into Washoku
              food traditions, Tokyo transit, shrine etiquette, and JLPT fundamentals taught
              through HD video masterclasses.
            </p>

            <div style={styles.ctaRow}>
              <Link to="/japanese" style={styles.primaryBtn} className="btn-primary-glow">
                <span>Explore Japanese Courses</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/login" style={styles.secondaryBtn}>
                <PlayCircle size={18} color="var(--orenji-primary)" />
                <span>Start Free Lessons</span>
              </Link>
            </div>

            <div style={styles.heroStatsBar}>
              <div style={styles.heroStatItem}>
                <span style={styles.heroStatNum}>4</span>
                <span style={styles.heroStatLabel}>Modules</span>
              </div>
              <div style={styles.heroStatItem}>
                <span style={styles.heroStatNum}>15</span>
                <span style={styles.heroStatLabel}>Lessons</span>
              </div>
              <div style={styles.heroStatItem}>
                <span style={styles.heroStatNum}>8</span>
                <span style={styles.heroStatLabel}>Free</span>
              </div>
              <div style={styles.heroStatItem}>
                <span style={styles.heroStatNum}>N5</span>
                <span style={styles.heroStatLabel}>JLPT</span>
              </div>
            </div>
          </div>

          <div style={styles.heroVisualCol} className="animate-fade-up-delay-1">
            <div style={styles.shojiCard}>
              <div style={styles.shojiHeader}>
                <div style={styles.shojiTabs}>
                  <button
                    type="button"
                    onClick={() => setHeroTab('word')}
                    style={{
                      ...styles.shojiTabBtn,
                      ...(heroTab === 'word' ? styles.shojiTabActive : {}),
                    }}
                  >
                    季 Autumn Word
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroTab('kana')}
                    style={{
                      ...styles.shojiTabBtn,
                      ...(heroTab === 'kana' ? styles.shojiTabActive : {}),
                    }}
                  >
                    あ Kana Sampler
                  </button>
                </div>
                {heroTab === 'word' && (
                  <button
                    type="button"
                    onClick={cycleWord}
                    style={styles.cycleBtn}
                    title="Next Japanese Autumn Word"
                  >
                    <RefreshCw size={13} />
                    <span>Next</span>
                  </button>
                )}
              </div>

              <div
                style={{
                  ...styles.mascotCenter,
                  boxShadow: petCount >= 5 ? '0 0 0 2px var(--orenji-primary), 0 8px 20px rgba(234,88,12,0.18)' : undefined,
                }}
                onClick={triggerCatReaction}
                onPointerMove={handleCatPointerMove}
                onMouseEnter={() => setShowCatBubble(true)}
                onMouseLeave={resetCatTilt}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') triggerCatReaction(); }}
                title="Tap or hover to pet Nyantaro!"
              >
                {showCatBubble && (
                  <div style={styles.catBubble}>
                    {petCount >= 5 ? '開運！Lucky Mode ✨' : CAT_GREETINGS[catGreetingIdx]}
                  </div>
                )}
                {particles.map((p) => (
                  <span
                    key={p.id}
                    className="cat-particle"
                    style={{ '--tx': p.tx, '--ty': p.ty } as React.CSSProperties}
                  >
                    {p.symbol}
                  </span>
                ))}
                <div
                  className={`cat-interactive ${catExcited ? 'cat-excited' : 'animate-float'}`}
                  style={{
                    transform: `perspective(400px) rotateX(${catTilt.rx}deg) rotateY(${catTilt.ry}deg)`,
                  }}
                >
                  <CultureMascot language="Japanese" size={112} />
                </div>
                <div style={styles.catMoodRow}>
                  <span style={styles.catHint}>
                    {petCount === 0 ? 'Tap or hover to pet Nyantaro' : `Petted ×${petCount}`}
                  </span>
                  <div style={styles.moodTrack}>
                    <div
                      style={{
                        ...styles.moodFill,
                        width: `${Math.min(100, (petCount / 5) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {heroTab === 'word' ? (
                <div style={styles.wordBox}>
                  <div style={styles.wordKanji}>{currentWord.kanji}</div>
                  <div style={styles.wordReading}>{currentWord.reading}</div>
                  <div style={styles.wordMeaning}>{currentWord.meaning}</div>
                  <p style={styles.wordNote}>{currentWord.note}</p>
                </div>
              ) : (
                <div style={styles.kanaSamplerBox}>
                  <div style={styles.kanaRow}>
                    {HIRAGANA_SAMPLER.map((item, idx) => (
                      <button
                        key={item.kana}
                        type="button"
                        onClick={() => setSelectedKana(idx)}
                        style={{
                          ...styles.kanaTile,
                          ...(selectedKana === idx ? styles.kanaTileActive : {}),
                        }}
                      >
                        <span style={styles.kanaChar}>{item.kana}</span>
                        <span style={styles.kanaRomaji}>{item.romaji}</span>
                      </button>
                    ))}
                  </div>
                  <div style={styles.kanaDetail}>
                    <span style={styles.kanaExample}>{currentKana.word}</span>
                    <span style={styles.kanaMeaning}>— {currentKana.meaning}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Pillars Section */}
      <section style={styles.pillarsSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.sectionHeader} className="animate-fade-up">
            <span style={styles.sectionEyebrow}>CURRICULUM • カリキュラム</span>
            <h2 style={styles.sectionTitle}>Four Pillars of Japanese Mastery</h2>
            <p style={styles.sectionSubtitle}>
              Every module blends practical language skills with authentic Japanese cultural context.
            </p>
          </div>

          <div style={styles.pillarsGrid}>
            {JAPANESE_PILLARS.map((pillar, idx) => (
              <Link
                key={pillar.id}
                to="/japanese"
                style={styles.pillarCard}
                className={`card-interactive animate-fade-up-delay-${Math.min(idx + 1, 3)}`}
              >
                <div style={styles.pillarTop}>
                  <div style={styles.pillarIconBox}>{pillar.icon}</div>
                  <span style={styles.pillarJpStamp}>{pillar.jpTag}</span>
                </div>
                <h3 style={styles.pillarTitle}>{pillar.title}</h3>
                <p style={styles.pillarDesc}>{pillar.description}</p>
                <div style={styles.pillarFooter}>
                  <span style={styles.lessonCount}>{pillar.lessons} HD Lessons</span>
                  <span style={styles.pillarLink}>
                    View Module <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Autumn Immersion Journey Section */}
      <section style={styles.journeySection}>
        <div style={styles.sectionContainer}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionEyebrow}>THE NYANTARO METHOD • 学習の流れ</span>
            <h2 style={styles.sectionTitle}>From First Hiragana to Tokyo Streets</h2>
            <p style={styles.sectionSubtitle}>
              A structured, stress-free path designed for real-world confidence.
            </p>
          </div>

          <div style={styles.journeyGrid}>
            <div style={styles.journeyStep} className="card-interactive">
              <div style={styles.stepStampRow}>
                <span style={styles.stepNumber}>01</span>
                <span style={styles.stepKanji}>基礎</span>
              </div>
              <h3 style={styles.stepTitle}>Script & Sound</h3>
              <p style={styles.stepDesc}>
                Read Hiragana and Katakana naturally in your first week with visual mnemonics and native pronunciation.
              </p>
            </div>

            <div style={styles.journeyStep} className="card-interactive">
              <div style={styles.stepStampRow}>
                <span style={styles.stepNumber}>02</span>
                <span style={styles.stepKanji}>文化</span>
              </div>
              <h3 style={styles.stepTitle}>Living Culture</h3>
              <p style={styles.stepDesc}>
                Watch HD cultural breakdowns—from ordering at a ramen shop to riding the Shinkansen with ease.
              </p>
            </div>

            <div style={styles.journeyStep} className="card-interactive">
              <div style={styles.stepStampRow}>
                <span style={styles.stepNumber}>03</span>
                <span style={styles.stepKanji}>会話</span>
              </div>
              <h3 style={styles.stepTitle}>Natural Fluency</h3>
              <p style={styles.stepDesc}>
                Speak politely and naturally using real-life Keigo, particles, and everyday expressions.
              </p>
            </div>
          </div>

          <div style={styles.autumnBanner}>
            <div style={styles.bannerText}>
              <h3 style={styles.bannerTitle}>Begin Your Autumn Japanese Journey Today</h3>
              <p style={styles.bannerSub}>
                8 free preview lessons ready to watch immediately—no credit card required.
              </p>
            </div>
            <Link to="/japanese" style={styles.primaryBtn} className="btn-primary-glow">
              <span>Enter Japanese Academy</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg-app)',
  },
  heroSection: {
    position: 'relative',
    overflow: 'hidden',
    padding: '40px 20px 56px',
    background: 'radial-gradient(circle at 82% 18%, rgba(234, 88, 12, 0.09) 0%, transparent 55%)',
    borderBottom: '1px solid var(--border-subtle)',
  },
  heroBgLayer: {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
    zIndex: 0,
  },
  heroBackdropSvg: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 'min(800px, 95vw)',
    height: 'auto',
    pointerEvents: 'none',
    zIndex: 0,
  },
  heroInner: {
    position: 'relative',
    zIndex: 1,
    maxWidth: '1160px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
    gap: 'clamp(28px, 5vw, 56px)',
    alignItems: 'center',
  },
  heroTextCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  editorialTagRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  hankoSeal: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '26px',
    height: '26px',
    borderRadius: '4px',
    backgroundColor: 'var(--orenji-primary)',
    color: '#FFFFFF',
    fontSize: '0.85rem',
    fontWeight: 800,
    flexShrink: 0,
  },
  editorialLabel: {
    fontSize: '0.78rem',
    fontWeight: 700,
    letterSpacing: '0.08em',
    color: 'var(--orenji-primary)',
  },
  mainHeading: {
    fontSize: 'clamp(2rem, 4.4vw, 3.35rem)',
    fontWeight: 800,
    lineHeight: 1.12,
    letterSpacing: '-0.03em',
    color: 'var(--text-primary)',
  },
  mainSub: {
    fontSize: 'clamp(0.98rem, 1.5vw, 1.12rem)',
    color: 'var(--text-secondary)',
    lineHeight: 1.65,
    maxWidth: '560px',
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginTop: '6px',
  },
  primaryBtn: {
    flex: '1 1 220px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '13px 18px',
    borderRadius: '8px',
    background: 'var(--orenji-gradient)',
    color: '#FFFFFF',
    fontWeight: 700,
    fontSize: '0.94rem',
    whiteSpace: 'nowrap',
    boxShadow: 'var(--shadow-orenji)',
  },
  secondaryBtn: {
    flex: '1 1 200px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '13px 18px',
    borderRadius: '8px',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-subtle)',
    color: 'var(--text-primary)',
    fontWeight: 600,
    fontSize: '0.94rem',
    whiteSpace: 'nowrap',
    boxShadow: 'var(--shadow-sm)',
  },
  trustRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    marginTop: '8px',
  },
  trustItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    fontWeight: 500,
  },
  heroStatsBar: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: '8px',
    marginTop: '10px',
    paddingTop: '16px',
    borderTop: '1px solid var(--border-subtle)',
  },
  heroStatItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '2px',
  },
  heroStatNum: {
    fontSize: '1.2rem',
    fontWeight: 800,
    color: 'var(--orenji-primary)',
    lineHeight: 1.1,
  },
  heroStatLabel: {
    fontSize: '0.75rem',
    fontWeight: 600,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  heroStatDivider: {
    width: '1px',
    height: '28px',
    backgroundColor: 'var(--border-subtle)',
  },
  shojiTabs: {
    display: 'flex',
    gap: '6px',
  },
  shojiTabBtn: {
    padding: '5px 10px',
    borderRadius: '6px',
    fontSize: '0.76rem',
    fontWeight: 700,
    color: 'var(--text-secondary)',
    backgroundColor: 'transparent',
    border: '1px solid transparent',
  },
  shojiTabActive: {
    color: 'var(--orenji-primary)',
    backgroundColor: 'var(--orenji-light)',
    border: '1px solid var(--orenji-border)',
  },
  kanaSamplerBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    paddingTop: '4px',
  },
  kanaRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '8px',
  },
  kanaTile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '10px 4px',
    borderRadius: '8px',
    border: '1px solid var(--border-subtle)',
    backgroundColor: 'var(--bg-subtle)',
    color: 'var(--text-primary)',
  },
  kanaTileActive: {
    border: '1.5px solid var(--orenji-primary)',
    backgroundColor: 'var(--orenji-light)',
    color: 'var(--orenji-primary)',
  },
  kanaChar: {
    fontSize: '1.3rem',
    fontWeight: 800,
    lineHeight: 1.2,
  },
  kanaRomaji: {
    fontSize: '0.72rem',
    fontWeight: 600,
    opacity: 0.8,
  },
  kanaDetail: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '10px',
    borderRadius: '6px',
    backgroundColor: 'var(--bg-subtle)',
    border: '1px solid var(--border-subtle)',
    fontSize: '0.9rem',
  },
  kanaExample: {
    fontWeight: 800,
    color: 'var(--orenji-primary)',
  },
  kanaMeaning: {
    color: 'var(--text-secondary)',
    fontWeight: 600,
  },
  heroVisualCol: {
    display: 'flex',
    justifyContent: 'center',
  },
  shojiCard: {
    width: '100%',
    maxWidth: '420px',
    backgroundColor: 'var(--bg-card)',
    borderRadius: '10px',
    border: '1px solid var(--orenji-border)',
    boxShadow: 'var(--shadow-hover)',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  shojiHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    borderBottom: '1px solid var(--border-subtle)',
    paddingBottom: '12px',
  },
  shojiTitleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  hankoSmall: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '22px',
    height: '22px',
    borderRadius: '3px',
    border: '1.5px solid var(--orenji-primary)',
    color: 'var(--orenji-primary)',
    fontSize: '0.75rem',
    fontWeight: 800,
  },
  shojiTitle: {
    fontSize: '0.74rem',
    fontWeight: 800,
    letterSpacing: '0.07em',
    color: 'var(--text-secondary)',
  },
  cycleBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 10px',
    borderRadius: '6px',
    border: '1px solid var(--border-subtle)',
    backgroundColor: 'var(--bg-subtle)',
    color: 'var(--text-secondary)',
    fontSize: '0.76rem',
    fontWeight: 600,
  },
  mascotCenter: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '18px 0 10px',
    backgroundColor: 'var(--orenji-light)',
    borderRadius: '6px',
    border: '1px solid var(--orenji-border)',
    cursor: 'pointer',
  },
  catBubble: {
    position: 'absolute',
    top: '8px',
    backgroundColor: '#FFFFFF',
    color: 'var(--orenji-primary)',
    border: '1.5px solid var(--orenji-primary)',
    borderRadius: '8px',
    padding: '4px 10px',
    fontSize: '0.78rem',
    fontWeight: 800,
    boxShadow: 'var(--shadow-sm)',
    zIndex: 2,
    pointerEvents: 'none',
  },
  catHint: {
    fontSize: '0.72rem',
    fontWeight: 700,
    color: 'var(--orenji-primary)',
  },
  catMoodRow: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '5px',
    marginTop: '6px',
    width: '65%',
  },
  moodTrack: {
    width: '100%',
    height: '5px',
    borderRadius: '999px',
    backgroundColor: 'rgba(234, 88, 12, 0.16)',
    overflow: 'hidden',
  },
  moodFill: {
    height: '100%',
    backgroundColor: 'var(--orenji-primary)',
    borderRadius: '999px',
    transition: 'width 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
  },
  wordBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    paddingTop: '4px',
  },
  wordTopRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
  },
  listenBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '5px 11px',
    borderRadius: '6px',
    backgroundColor: 'var(--orenji-light)',
    border: '1px solid var(--orenji-border)',
    color: 'var(--orenji-primary)',
    fontSize: '0.78rem',
    fontWeight: 700,
  },
  wordKanji: {
    fontSize: '1.75rem',
    fontWeight: 800,
    color: 'var(--text-primary)',
    lineHeight: 1.2,
  },
  wordReading: {
    fontSize: '0.85rem',
    fontWeight: 700,
    color: 'var(--orenji-primary)',
  },
  wordMeaning: {
    fontSize: '0.95rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginTop: '2px',
  },
  wordNote: {
    fontSize: '0.84rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
  },
  pillarsSection: {
    padding: 'clamp(40px, 6vw, 68px) 20px',
  },
  sectionContainer: {
    maxWidth: '1160px',
    margin: '0 auto',
  },
  sectionHeader: {
    textAlign: 'center',
    maxWidth: '640px',
    margin: '0 auto clamp(28px, 4vw, 44px)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  sectionEyebrow: {
    fontSize: '0.78rem',
    fontWeight: 800,
    letterSpacing: '0.1em',
    color: 'var(--orenji-primary)',
  },
  sectionTitle: {
    fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
    fontWeight: 800,
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  sectionSubtitle: {
    fontSize: '0.98rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  },
  pillarsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
    gap: '20px',
  },
  pillarCard: {
    backgroundColor: 'var(--bg-card)',
    borderRadius: '10px',
    border: '1px solid var(--border-subtle)',
    padding: '22px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    boxShadow: 'var(--shadow-card)',
  },
  pillarTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pillarIconBox: {
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    backgroundColor: 'var(--orenji-light)',
    border: '1px solid var(--orenji-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillarJpStamp: {
    fontSize: '0.82rem',
    fontWeight: 800,
    color: 'var(--orenji-primary)',
    border: '1.5px solid var(--orenji-border)',
    padding: '3px 9px',
    borderRadius: '4px',
  },
  pillarTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  pillarDesc: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.55,
    flex: 1,
  },
  pillarFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: '12px',
    borderTop: '1px solid var(--border-subtle)',
    fontSize: '0.84rem',
  },
  lessonCount: {
    color: 'var(--text-muted)',
    fontWeight: 600,
  },
  pillarLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    color: 'var(--orenji-primary)',
    fontWeight: 700,
  },
  journeySection: {
    padding: 'clamp(40px, 6vw, 68px) 20px',
    backgroundColor: 'var(--bg-card)',
    borderTop: '1px solid var(--border-subtle)',
  },
  journeyGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
    gap: '20px',
    marginBottom: '36px',
  },
  journeyStep: {
    backgroundColor: 'var(--bg-subtle)',
    borderRadius: '10px',
    border: '1px solid var(--border-subtle)',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  stepStampRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '4px',
  },
  stepNumber: {
    fontSize: '0.82rem',
    fontWeight: 800,
    letterSpacing: '0.08em',
    color: 'var(--orenji-primary)',
  },
  stepKanji: {
    fontSize: '0.85rem',
    fontWeight: 800,
    color: '#FFFFFF',
    backgroundColor: 'var(--orenji-primary)',
    padding: '3px 9px',
    borderRadius: '4px',
  },
  stepTitle: {
    fontSize: '1.12rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  stepDesc: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
  },
  autumnBanner: {
    backgroundColor: 'var(--orenji-light)',
    border: '1px solid var(--orenji-border)',
    borderRadius: '10px',
    padding: 'clamp(20px, 4vw, 32px)',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '20px',
  },
  bannerText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    maxWidth: '580px',
  },
  bannerTitle: {
    fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
    fontWeight: 800,
    color: 'var(--text-primary)',
  },
  bannerSub: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
  },
};
