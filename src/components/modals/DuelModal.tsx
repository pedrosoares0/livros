import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  BookOpen,
  CheckCircle2,
  Share2,
  Feather,
  Compass,
  Zap,
  Moon,
  HeartHandshake,
  ArrowUpRight,
  Sparkles,
  FileText,
  Target,
} from 'lucide-react';
import { BookEvaluation, BookDuelVerdict, UserRatingsMap } from '../../types';
import {
  analyzeBookDuelWithGemini,
  buildInstantDuelVerdict,
  getCachedDuelVerdict,
} from '../../services/geminiEvaluator';
import { getEffectiveScore } from '../../services/ratings';
import { BookCover } from '../BookCover';

interface DuelModalProps {
  books: BookEvaluation[];
  allBooks?: BookEvaluation[];
  userRatings?: UserRatingsMap;
  savedBookIds?: Set<string>;
  onClose: () => void;
  onSelectBook: (book: BookEvaluation) => void;
  onToggleSave?: (book: BookEvaluation) => void;
  onChangeDuelBooks?: (nextBooks: BookEvaluation[]) => void;
}

const INTRO_DURATION_MS = 950;

// Paleta editorial limpa para identificar cada livro no Radar, Raio-X e Climas sem repetir títulos
const CONTENDER_PALETTES = [
  {
    stroke: '#059669', // emerald-600
    fill: '#10b981', // emerald-500
    dot: 'bg-emerald-500',
    bar: 'bg-emerald-500',
    colTint: 'bg-emerald-50/70',
    pillActive: 'bg-emerald-50 border-emerald-300/90 text-emerald-950',
    badgeText: 'text-emerald-700',
  },
  {
    stroke: '#4f46e5', // indigo-600
    fill: '#6366f1', // indigo-500
    dot: 'bg-indigo-500',
    bar: 'bg-indigo-500',
    colTint: 'bg-indigo-50/70',
    pillActive: 'bg-indigo-50 border-indigo-300/90 text-indigo-950',
    badgeText: 'text-indigo-700',
  },
  {
    stroke: '#d97706', // amber-600
    fill: '#f59e0b', // amber-500
    dot: 'bg-amber-500',
    bar: 'bg-amber-500',
    colTint: 'bg-amber-50/70',
    pillActive: 'bg-amber-50 border-amber-300/90 text-amber-950',
    badgeText: 'text-amber-700',
  },
] as const;

// Cache em memória (0ms) da cor dominante vibrante de cada capa
const coverColorCache = new Map<string, { bg: string; border: string; shadow: string }>();

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

/**
 * Extrai a cor mais vibrante da capa em um micro-canvas 12x16 (< 0.1ms) e cacheia por URL.
 */
function extractVibrantCoverTheme(
  coverUrl: string
): Promise<{ bg: string; border: string; shadow: string } | null> {
  if (!coverUrl) return Promise.resolve(null);
  if (coverColorCache.has(coverUrl)) {
    return Promise.resolve(coverColorCache.get(coverUrl)!);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const w = 12;
        const h = 16;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;

        let bestH = 0;
        let bestS = 0;
        let bestL = 35;
        let bestScore = -1;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          if (a < 180) continue;

          const [hue, sat, light] = rgbToHsl(r, g, b);
          if (light < 12 || light > 88) continue;

          const midLightBonus = 1 - Math.abs(light - 50) / 50;
          const score = sat * 1.6 + midLightBonus * 35;
          if (score > bestScore) {
            bestScore = score;
            bestH = hue;
            bestS = sat;
            bestL = light;
          }
        }

        if (bestScore < 18 || bestS < 12) {
          const fallbackMono = {
            bg: 'linear-gradient(180deg, hsl(240, 6%, 26%) 0%, hsl(240, 7%, 15%) 100%)',
            border: 'hsla(0, 0%, 100%, 0.22)',
            shadow: '0 8px 20px -4px rgba(0, 0, 0, 0.32)',
          };
          coverColorCache.set(coverUrl, fallbackMono);
          resolve(fallbackMono);
          return;
        }

        const finalS = Math.min(88, Math.max(58, bestS + 14));
        const finalLTop = Math.min(48, Math.max(38, bestL));
        const finalLBottom = Math.max(26, finalLTop - 11);

        const theme = {
          bg: `linear-gradient(180deg, hsl(${bestH}, ${finalS}%, ${finalLTop}%) 0%, hsl(${bestH}, ${finalS}%, ${finalLBottom}%) 100%)`,
          border: `hsl(${bestH}, ${finalS}%, ${Math.min(62, finalLTop + 14)}%)`,
          shadow: `0 8px 22px -4px hsla(${bestH}, ${finalS}%, ${finalLBottom}%, 0.45), 0 2px 6px -1px hsla(${bestH}, ${finalS}%, 20%, 0.22)`,
        };
        coverColorCache.set(coverUrl, theme);
        resolve(theme);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = coverUrl;
  });
}

// Geometria do Radar Hexagonal (6 critérios, 0–10)
const RADAR_CX = 150;
const RADAR_CY = 114;
const RADAR_R = 72;

const RADAR_AXES = [
  {
    id: 'originalidade',
    label: 'Originalidade',
    shortLabel: 'Original.',
    icon: Compass,
    angle: -Math.PI / 2,
    getValue: (b: BookEvaluation) => Math.floor(10 - (b.criteria?.genericidade ?? 3)),
  },
  {
    id: 'qualidadeTecnica',
    label: 'Técnica',
    shortLabel: 'Técnica',
    icon: Feather,
    angle: -Math.PI / 6,
    getValue: (b: BookEvaluation) => Math.floor(b.criteria?.qualidadeTecnica ?? 8),
  },
  {
    id: 'worldbuilding',
    label: 'Universo',
    shortLabel: 'Universo',
    icon: BookOpen,
    angle: Math.PI / 6,
    getValue: (b: BookEvaluation) => Math.floor(b.criteria?.worldbuilding ?? 8),
  },
  {
    id: 'ritmo',
    label: 'Ritmo',
    shortLabel: 'Ritmo',
    icon: Zap,
    angle: Math.PI / 2,
    getValue: (b: BookEvaluation) => Math.floor(b.criteria?.ritmo ?? 6),
  },
  {
    id: 'tomSombrio',
    label: 'Sombrio',
    shortLabel: 'Sombrio',
    icon: Moon,
    angle: (5 * Math.PI) / 6,
    getValue: (b: BookEvaluation) => Math.floor(b.criteria?.tomSombrio ?? 6),
  },
  {
    id: 'impactoEmocional',
    label: 'Impacto',
    shortLabel: 'Impacto',
    icon: HeartHandshake,
    angle: -(5 * Math.PI) / 6,
    getValue: (b: BookEvaluation) => Math.floor(b.criteria?.impactoEmocional ?? 6),
  },
] as const;

function polarPoint(angle: number, ratio: number): [number, number] {
  return [
    RADAR_CX + Math.cos(angle) * RADAR_R * ratio,
    RADAR_CY + Math.sin(angle) * RADAR_R * ratio,
  ];
}

function buildHexPoints(values: number[]): string {
  return RADAR_AXES.map((axis, i) => {
    const ratio = Math.min(1, Math.max(0.15, (values[i] ?? 5) / 10));
    const [x, y] = polarPoint(axis.angle, ratio);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
}

function getShortBookLabel(title: string, maxLen = 18): string {
  const clean = (title || '').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

export const DuelModal: React.FC<DuelModalProps> = ({
  books,
  userRatings,
  onClose,
  onSelectBook,
}) => {
  const [aiVerdictMap, setAiVerdictMap] = useState<Record<string, BookDuelVerdict>>({});
  const [copiedAlert, setCopiedAlert] = useState(false);
  const [focusState, setFocusState] = useState<{ key: string; id: string | null }>({
    key: '',
    id: null,
  });
  const [moodState, setMoodState] = useState<{ key: string; id: string | null }>({
    key: '',
    id: null,
  });
  const [extractedThemes, setExtractedThemes] = useState<
    Record<string, { bg: string; border: string; shadow: string }>
  >({});

  const booksKey = useMemo(
    () => books.map((b) => b.id).sort().join('|'),
    [books]
  );

  const focusedBookId = focusState.key === booksKey ? focusState.id : null;
  const activeMoodBookId = moodState.key === booksKey ? moodState.id : null;

  const cachedOrAiVerdict = useMemo(() => {
    if (books.length < 2) return null;
    return aiVerdictMap[booksKey] || getCachedDuelVerdict(books);
  }, [books, booksKey, aiVerdictMap]);

  // Se já existe cache local, revela imediatamente sem atraso; senão, breve intro de ~0.95s
  const [settledKey, setSettledKey] = useState<string>('');
  const isIntroLoading = !cachedOrAiVerdict && settledKey !== booksKey;

  useEffect(() => {
    if (cachedOrAiVerdict) return;
    const timer = setTimeout(() => {
      setSettledKey(booksKey);
    }, INTRO_DURATION_MS);
    return () => clearTimeout(timer);
  }, [booksKey, cachedOrAiVerdict]);

  // Pré-calcula a cor vibrante das capas
  useEffect(() => {
    let isMounted = true;
    for (const b of books) {
      if (!b.coverUrl) continue;
      extractVibrantCoverTheme(b.coverUrl).then((theme) => {
        if (isMounted && theme) {
          setExtractedThemes((prev) =>
            prev[b.coverUrl] ? prev : { ...prev, [b.coverUrl]: theme }
          );
        }
      });
    }
    return () => {
      isMounted = false;
    };
  }, [books]);

  const verdict = useMemo(() => {
    if (books.length < 2) return null;
    return cachedOrAiVerdict || buildInstantDuelVerdict(books);
  }, [books, cachedOrAiVerdict]);

  const isRefiningWithAi = books.length >= 2 && !cachedOrAiVerdict;

  useEffect(() => {
    if (books.length < 2 || cachedOrAiVerdict) return;

    const controller = new AbortController();
    analyzeBookDuelWithGemini(books, controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) {
          setAiVerdictMap((prev) => ({ ...prev, [booksKey]: res }));
        }
      })
      .catch(() => {
        // Fallback instantâneo permanece ativo
      });

    return () => controller.abort();
  }, [books, booksKey, cachedOrAiVerdict]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const winnerBook = useMemo(
    () => (verdict ? books.find((b) => b.id === verdict.winnerId) || books[0] : books[0]),
    [books, verdict]
  );

  // Vencedor sempre em #1 (Esmeralda), demais na sequência (#2 Índigo, #3 Âmbar)
  const orderedBooks = useMemo(() => {
    if (!winnerBook) return books;
    return [winnerBook, ...books.filter((b) => b.id !== winnerBook.id)];
  }, [books, winnerBook]);

  if (books.length < 2 || !verdict) return null;

  const winnerCoverTheme = winnerBook?.coverUrl
    ? extractedThemes[winnerBook.coverUrl] || coverColorCache.get(winnerBook.coverUrl)
    : undefined;

  const effectiveMoodBookId = activeMoodBookId || focusedBookId || winnerBook.id;
  const activeMoodBook =
    orderedBooks.find((b) => b.id === effectiveMoodBookId) || orderedBooks[0];
  const activeMoodIndex = orderedBooks.findIndex((b) => b.id === activeMoodBook.id);
  const activeMoodScenario = verdict.scenarios.find((s) => s.bookId === activeMoodBook.id);

  const toggleFocusBook = (bookId: string) => {
    const next = focusedBookId === bookId ? null : bookId;
    setFocusState({ key: booksKey, id: next });
    if (next) {
      setMoodState({ key: booksKey, id: next });
    }
  };

  // Linhas da matriz visual "Raio-X"
  const maxPages = Math.max(...orderedBooks.map((b) => b.pages || 1));
  const minPages = Math.min(...orderedBooks.map((b) => b.pages || 9999));

  const matrixRows = [
    {
      id: 'encaixe',
      label: 'Encaixe',
      icon: Target,
      isPages: false,
      values: orderedBooks.map((b) => Math.floor(getEffectiveScore(b, userRatings))),
    },
    {
      id: 'paginas',
      label: 'Páginas',
      icon: FileText,
      isPages: true,
      values: orderedBooks.map((b) => b.pages || 0),
    },
    ...RADAR_AXES.map((axis) => ({
      id: axis.id,
      label: axis.label,
      icon: axis.icon,
      isPages: false,
      values: orderedBooks.map((b) => axis.getValue(b)),
    })),
  ];

  const generateDuelText = () => {
    const header = `VEREDITO — Comparativo\n${orderedBooks.map((b) => b.title).join(' vs. ')}`;
    const winnerLine = `Comece por: ${winnerBook.title} (${winnerBook.author})`;
    const headlineLine = `"${verdict.headline}"`;
    const scenariosLines = orderedBooks
      .map((b, i) => {
        const sc = verdict.scenarios.find((s) => s.bookId === b.id);
        const eff = Math.floor(getEffectiveScore(b, userRatings));
        return `#${i + 1} ${b.title} (${b.pages}p · Encaixe ${eff}): ${sc ? `${sc.label} — ${sc.reason}` : b.veredito}`;
      })
      .join('\n');

    return `${header}\n${winnerLine}\n${headlineLine}\n\n${scenariosLines}`;
  };

  const copyDuelToClipboard = async () => {
    await navigator.clipboard.writeText(generateDuelText());
    setCopiedAlert(true);
    setTimeout(() => setCopiedAlert(false), 2400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-3 lg:p-4 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-sm z-10 cursor-pointer"
      />

      {/* Modal Sheet */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{
          type: 'spring',
          bounce: 0,
          duration: 0.34,
        }}
        className={`relative w-full ${
          isIntroLoading
            ? 'max-w-md sm:max-w-lg md:max-w-xl'
            : 'max-w-lg md:max-w-4xl lg:max-w-[1040px]'
        } max-h-[93dvh] sm:max-h-[89vh] bg-white border border-black/[0.08] rounded-t-3xl sm:rounded-3xl shadow-[0_25px_65px_-15px_rgba(0,0,0,0.26)] flex flex-col overflow-hidden text-[#1d1d1f] z-20 will-change-transform transition-[max-width] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]`}
      >
        {/* iOS Handle */}
        <div className="w-9 h-1 bg-neutral-300/90 rounded-full mx-auto mt-2 sm:hidden shrink-0" />

        {/* Copy Toast */}
        <AnimatePresence>
          {copiedAlert && (
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.25 }}
              className="absolute top-3 left-1/2 -translate-x-1/2 z-50 px-3.5 py-1.5 rounded-full bg-[#1d1d1f] text-white shadow-xl flex items-center gap-1.5 text-xs font-semibold border border-white/10 pointer-events-none select-none"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Comparativo copiado!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Corner Controls */}
        <div className="absolute top-2.5 right-3 sm:top-3 sm:right-4 z-30 flex items-center gap-1">
          {!isIntroLoading && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileTap={{ scale: 0.92 }}
              onClick={copyDuelToClipboard}
              title="Copiar comparativo"
              className="p-2 rounded-full bg-white/85 backdrop-blur-md hover:bg-neutral-100 text-[#86868b] hover:text-[#1d1d1f] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </motion.button>
          )}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onClose}
            aria-label="Fechar"
            className="p-2 rounded-full bg-white/85 backdrop-blur-md hover:bg-neutral-100 text-[#86868b] hover:text-[#1d1d1f] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-4 sm:px-6 md:px-7 pt-5 pb-6 sm:pt-6 sm:pb-6 hide-scrollbar flex-1">
          <AnimatePresence mode="wait" initial={false}>
            {isIntroLoading ? (
              /* Intro Rápida (<1s) */
              <motion.div
                key="duel-intro-loading"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="py-7 sm:py-9 flex flex-col items-center justify-center text-center space-y-5 select-none"
              >
                <div className="flex items-center justify-center gap-4 sm:gap-6 pt-1">
                  {books.map((book, idx) => (
                    <motion.div
                      key={`intro-${book.id}`}
                      initial={{ opacity: 0, y: 10, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        type: 'spring',
                        bounce: 0,
                        duration: 0.32,
                        delay: idx * 0.05,
                      }}
                      className="relative w-22 sm:w-26 md:w-28"
                    >
                      <BookCover
                        title={book.title}
                        author={book.author}
                        coverUrl={book.coverUrl}
                        notaEncaixe={book.notaEncaixe}
                        userRating={userRatings?.[book.id]?.rating}
                      />
                    </motion.div>
                  ))}
                </div>

                <div className="w-36 sm:w-44 h-[2px] rounded-full bg-black/[0.08] overflow-hidden">
                  <motion.div
                    className="h-full bg-[#1d1d1f] rounded-full origin-left"
                    initial={{ scaleX: 0.1 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: INTRO_DURATION_MS / 1000,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                  />
                </div>
              </motion.div>
            ) : (
              /* Layout Visual-First: Capas Identificadas por Cor + Veredito Enxuto + Radar + Raio-X */
              <motion.div
                key="duel-comparison-content"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="flex flex-col md:grid md:grid-cols-12 md:gap-7 items-stretch"
              >
                {/* COLUNA ESQUERDA (Desktop) / TOPO (Mobile): Capas com Código de Cor */}
                <div className="w-full md:col-span-3 md:flex md:flex-col md:justify-center">
                  <div
                    className={`w-full pt-2 pb-1 ${
                      orderedBooks.length === 3
                        ? 'grid grid-cols-3 gap-2.5 items-end'
                        : 'grid grid-cols-2 gap-5 items-end max-w-[300px] mx-auto md:max-w-none'
                    } md:flex md:flex-col md:items-center md:gap-4`}
                  >
                    {orderedBooks.map((book, idx) => {
                      const isWinner = idx === 0;
                      const palette = CONTENDER_PALETTES[idx % CONTENDER_PALETTES.length];
                      const isDimmed = Boolean(focusedBookId && focusedBookId !== book.id);
                      const isFocused = focusedBookId === book.id;

                      const coverWidthClass = isWinner
                        ? orderedBooks.length === 3
                          ? 'w-full max-w-[100px] sm:max-w-[116px] md:w-28'
                          : 'w-full max-w-[120px] sm:max-w-[134px] md:w-32'
                        : orderedBooks.length === 3
                          ? 'w-full max-w-[86px] sm:max-w-[100px] md:w-22'
                          : 'w-full max-w-[106px] sm:max-w-[120px] md:w-26';

                      return (
                        <motion.button
                          type="button"
                          key={book.id}
                          animate={{
                            opacity: isDimmed ? 0.38 : 1,
                            scale: isFocused ? 1.03 : isDimmed ? 0.95 : 1,
                          }}
                          whileTap={{ scale: 0.96 }}
                          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                          onClick={() => toggleFocusBook(book.id)}
                          className="flex flex-col items-center text-center cursor-pointer group select-none w-full focus:outline-none"
                          title={`Destacar ${book.title} no comparativo`}
                        >
                          <div className={`relative ${coverWidthClass} mx-auto mb-2`}>
                            {/* Glow suave na capa #1 ou no livro destacado */}
                            {(isWinner || isFocused) && book.coverUrl && (
                              <div
                                aria-hidden="true"
                                className="absolute -inset-2 rounded-2xl overflow-hidden pointer-events-none -z-10 opacity-45"
                                style={{
                                  transform: 'translate3d(0, 4px, 0)',
                                  filter: 'blur(14px) saturate(1.3)',
                                }}
                              >
                                <img
                                  src={book.coverUrl}
                                  alt=""
                                  className="w-full h-full object-cover"
                                  loading="eager"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            )}

                            <BookCover
                              title={book.title}
                              author={book.author}
                              coverUrl={book.coverUrl}
                              notaEncaixe={book.notaEncaixe}
                              userRating={userRatings?.[book.id]?.rating}
                            />
                          </div>

                          {/* Identidade compacta: Bolinha de cor + Título + Páginas (sem repetir Encaixe) */}
                          <div className="w-full max-w-[120px] md:max-w-[170px] space-y-0.5 px-0.5">
                            <div className="flex items-center justify-center gap-1.5 min-w-0">
                              <span className={`w-2 h-2 rounded-full shrink-0 ${palette.dot}`} />
                              <span
                                className={`text-[11.5px] sm:text-xs truncate leading-tight tracking-tight ${
                                  isWinner || isFocused
                                    ? 'font-bold text-[#1d1d1f]'
                                    : 'font-semibold text-[#48484a]'
                                }`}
                              >
                                {book.title}
                              </span>
                            </div>
                            <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#86868b] font-score">
                              {isWinner && (
                                <span className="font-bold text-emerald-700">#1</span>
                              )}
                              <span>{book.pages} págs</span>
                            </div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* COLUNA DIREITA (Desktop) / CORPO (Mobile): Veredito Direto + Radar + Raio-X + Clima */}
                <div className="w-full md:col-span-9 space-y-3 min-w-0 mt-3.5 md:mt-0">
                  {/* 1. Faixa de Decisão Enxuta (Zero título repetido, 1 frase seca + CTA) */}
                  <div className="rounded-2xl bg-neutral-50/95 border border-neutral-200/80 px-3.5 py-3 space-y-2">
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="min-w-0 flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 bg-emerald-500 ${
                            isRefiningWithAi ? 'animate-pulse' : ''
                          }`}
                        />
                        <div className="min-w-0">
                          <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#86868b] block leading-none mb-0.5">
                            {isRefiningWithAi ? 'Calibrando escolha…' : 'Comece por'}
                          </span>
                          <h2 className="text-sm sm:text-[15px] font-extrabold text-[#1d1d1f] tracking-tight truncate leading-tight">
                            {winnerBook.title}
                          </h2>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectBook(winnerBook)}
                        style={
                          winnerCoverTheme
                            ? {
                                background: winnerCoverTheme.bg,
                                borderColor: winnerCoverTheme.border,
                                boxShadow: `${winnerCoverTheme.shadow}, inset 0 1px 0 rgba(255,255,255,0.28)`,
                              }
                            : undefined
                        }
                        className="group/cta relative isolate shrink-0 inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full bg-[#1d1d1f] text-white font-bold text-[11px] tracking-tight border border-white/20 shadow-sm overflow-hidden transition-all duration-150 cursor-pointer hover:brightness-110 active:scale-95 select-none"
                      >
                        {!winnerCoverTheme && winnerBook.coverUrl && (
                          <img
                            src={winnerBook.coverUrl}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover scale-[2.2] blur-lg saturate-[2.4] brightness-[0.8] pointer-events-none -z-10"
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-black/20 pointer-events-none -z-10"
                        />
                        <span className="relative z-10 drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]">
                          Ver ficha
                        </span>
                        <span className="relative z-10 w-4 h-4 rounded-full bg-white/22 flex items-center justify-center">
                          <ArrowUpRight className="w-2.5 h-2.5 text-white stroke-[2.5]" />
                        </span>
                      </button>
                    </div>

                    <p className="text-[12px] sm:text-[12.5px] text-[#48484a] leading-snug line-clamp-2">
                      {verdict.headline}
                    </p>
                  </div>

                  {/* 2. Bloco Visual Principal: Radar DNA + Matriz Raio-X lado a lado no desktop */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
                    {/* 2A. Gráfico Radar Interativo ("DNA Comparado") */}
                    <div className="lg:col-span-6 rounded-2xl bg-neutral-50/75 border border-neutral-200/80 p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#86868b]">
                          DNA Comparado
                        </span>
                        {/* Filtro rápido por obra */}
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setFocusState({ key: booksKey, id: null })}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border transition-colors cursor-pointer ${
                              focusedBookId === null
                                ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                                : 'bg-white text-[#6e6e73] border-neutral-200 hover:border-neutral-300'
                            }`}
                          >
                            Todos
                          </button>
                          {orderedBooks.map((book, idx) => {
                            const palette = CONTENDER_PALETTES[idx % CONTENDER_PALETTES.length];
                            const active = focusedBookId === book.id;
                            return (
                              <button
                                key={`filter-${book.id}`}
                                type="button"
                                onClick={() => toggleFocusBook(book.id)}
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                                  active
                                    ? palette.pillActive
                                    : 'bg-white text-[#6e6e73] border-neutral-200 hover:border-neutral-300'
                                }`}
                                title={book.title}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${palette.dot}`} />
                                <span>#{idx + 1}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Hexágono SVG limpo e sem corte de labels */}
                      <svg
                        viewBox="0 0 300 228"
                        className="w-full max-w-[295px] mx-auto h-auto select-none overflow-visible"
                        role="img"
                        aria-label="Gráfico comparativo de critérios dos livros"
                      >
                        {/* Anéis concêntricos (2.5, 5, 7.5, 10) */}
                        {[0.25, 0.5, 0.75, 1].map((ring) => (
                          <polygon
                            key={ring}
                            points={RADAR_AXES.map((axis) => {
                              const [x, y] = polarPoint(axis.angle, ring);
                              return `${x.toFixed(1)},${y.toFixed(1)}`;
                            }).join(' ')}
                            fill={ring === 1 ? 'rgba(255,255,255,0.65)' : 'none'}
                            stroke="#e5e5ea"
                            strokeWidth={ring === 1 ? 1 : 0.75}
                          />
                        ))}

                        {/* Eixos radiais */}
                        {RADAR_AXES.map((axis) => {
                          const [x, y] = polarPoint(axis.angle, 1);
                          return (
                            <line
                              key={`spoke-${axis.id}`}
                              x1={RADAR_CX}
                              y1={RADAR_CY}
                              x2={x}
                              y2={y}
                              stroke="#e5e5ea"
                              strokeWidth={0.75}
                            />
                          );
                        })}

                        {/* Polígonos dos livros (renderiza #3 -> #2 -> #1 para o #1 ficar em destaque no topo) */}
                        {[...orderedBooks]
                          .map((book, idx) => ({ book, idx }))
                          .sort((a, b) => {
                            if (focusedBookId === a.book.id) return 1;
                            if (focusedBookId === b.book.id) return -1;
                            return b.idx - a.idx;
                          })
                          .map(({ book, idx }) => {
                            const palette = CONTENDER_PALETTES[idx % CONTENDER_PALETTES.length];
                            const vals = RADAR_AXES.map((axis) => axis.getValue(book));
                            const points = buildHexPoints(vals);
                            const isDimmed = Boolean(focusedBookId && focusedBookId !== book.id);
                            const isFocused = focusedBookId === book.id;

                            return (
                              <g key={`poly-${book.id}`}>
                                <motion.polygon
                                  initial={{ opacity: 0, scale: 0.7 }}
                                  animate={{
                                    opacity: isDimmed ? 0.16 : 1,
                                    scale: 1,
                                  }}
                                  transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                                  style={{ transformOrigin: `${RADAR_CX}px ${RADAR_CY}px` }}
                                  points={points}
                                  fill={palette.fill}
                                  fillOpacity={isFocused ? 0.3 : idx === 0 && !focusedBookId ? 0.22 : 0.14}
                                  stroke={palette.stroke}
                                  strokeWidth={isFocused ? 2.4 : idx === 0 ? 2 : 1.6}
                                  strokeLinejoin="round"
                                  strokeDasharray={isDimmed ? '3 3' : undefined}
                                />

                                {/* Pontos nos vértices */}
                                {!isDimmed &&
                                  RADAR_AXES.map((axis, axisIdx) => {
                                    const ratio = Math.min(1, Math.max(0.15, vals[axisIdx] / 10));
                                    const [px, py] = polarPoint(axis.angle, ratio);
                                    return (
                                      <g key={`dot-${book.id}-${axis.id}`}>
                                        <circle
                                          cx={px}
                                          cy={py}
                                          r={isFocused ? 3.5 : 2.6}
                                          fill="#ffffff"
                                          stroke={palette.stroke}
                                          strokeWidth={1.8}
                                        />
                                        {isFocused && (
                                          <text
                                            x={px + Math.cos(axis.angle) * 11}
                                            y={py + Math.sin(axis.angle) * 10 + 3}
                                            textAnchor="middle"
                                            fontSize="9.5"
                                            fontWeight="800"
                                            fill={palette.stroke}
                                          >
                                            {vals[axisIdx]}
                                          </text>
                                        )}
                                      </g>
                                    );
                                  })}
                              </g>
                            );
                          })}

                        {/* Rótulos dos 6 eixos */}
                        {RADAR_AXES.map((axis) => {
                          const [lx, ly] = polarPoint(axis.angle, 1.19);
                          const cos = Math.cos(axis.angle);
                          const anchor =
                            Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end';
                          const dy =
                            axis.angle === -Math.PI / 2
                              ? -2
                              : axis.angle === Math.PI / 2
                                ? 8
                                : 3;

                          return (
                            <text
                              key={`lbl-${axis.id}`}
                              x={lx}
                              y={ly + dy}
                              textAnchor={anchor}
                              fontSize="9.5"
                              fontWeight="600"
                              fill="#6e6e73"
                              letterSpacing="0.01em"
                            >
                              {axis.label}
                            </text>
                          );
                        })}
                      </svg>
                    </div>

                    {/* 2B. Matriz Visual "Raio-X" (1 tabela limpa com mini-capas no cabeçalho — zero repetição de títulos) */}
                    <div className="lg:col-span-6 rounded-2xl bg-white border border-neutral-200/80 overflow-hidden flex flex-col">
                      {/* Cabeçalho com mini-capas */}
                      <div
                        className="grid items-center bg-neutral-50/90 border-b border-neutral-200/75 px-3 py-2 gap-1.5"
                        style={{
                          gridTemplateColumns: `minmax(88px, 1.15fr) repeat(${orderedBooks.length}, minmax(0, 1fr))`,
                        }}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#86868b]">
                          Raio-X
                        </span>
                        {orderedBooks.map((book, idx) => {
                          const palette = CONTENDER_PALETTES[idx % CONTENDER_PALETTES.length];
                          const isFocused = focusedBookId === book.id;
                          return (
                            <button
                              key={`col-head-${book.id}`}
                              type="button"
                              onClick={() => toggleFocusBook(book.id)}
                              className={`flex items-center justify-center gap-1.5 py-0.5 rounded-lg transition-colors cursor-pointer ${
                                isFocused ? palette.colTint : 'hover:bg-neutral-100'
                              }`}
                              title={book.title}
                            >
                              {book.coverUrl ? (
                                <img
                                  src={book.coverUrl}
                                  alt={book.title}
                                  className="w-4 h-6 rounded-[3px] object-cover shadow-2xs border border-black/10 shrink-0"
                                  referrerPolicy="no-referrer"
                                />
                              ) : null}
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${palette.dot}`} />
                              <span className="text-[10.5px] font-bold text-[#1d1d1f]">
                                #{idx + 1}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Linhas de métricas */}
                      <div className="divide-y divide-neutral-100 flex-1">
                        {matrixRows.map((row) => {
                          const Icon = row.icon;
                          const maxVal = Math.max(...row.values);

                          return (
                            <div
                              key={row.id}
                              className="grid items-center px-3 py-2 gap-1.5"
                              style={{
                                gridTemplateColumns: `minmax(88px, 1.15fr) repeat(${orderedBooks.length}, minmax(0, 1fr))`,
                              }}
                            >
                              <div className="flex items-center gap-1.5 min-w-0">
                                <Icon className="w-3.5 h-3.5 text-[#6e6e73] shrink-0 stroke-[2]" />
                                <span className="text-[11.5px] font-semibold text-[#1d1d1f] truncate">
                                  {row.label}
                                </span>
                              </div>

                              {orderedBooks.map((book, idx) => {
                                const val = row.values[idx];
                                const palette = CONTENDER_PALETTES[idx % CONTENDER_PALETTES.length];
                                const isLeader = row.isPages
                                  ? val === minPages && maxPages - minPages >= 20
                                  : val === maxVal;
                                const isFocused = focusedBookId === book.id;
                                const isDimmed = Boolean(focusedBookId && focusedBookId !== book.id);
                                const barPct = row.isPages
                                  ? Math.min(100, Math.max(18, Math.round((val / maxPages) * 100)))
                                  : Math.min(100, Math.max(12, val * 10));

                                return (
                                  <div
                                    key={`${row.id}-${book.id}`}
                                    className={`flex flex-col items-center justify-center rounded-md py-0.5 px-1 transition-opacity duration-150 ${
                                      isFocused ? palette.colTint : ''
                                    } ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
                                  >
                                    <span
                                      className={`text-[12px] font-score tabular-nums leading-none ${
                                        isLeader
                                          ? 'font-extrabold text-[#1d1d1f]'
                                          : 'font-semibold text-[#86868b]'
                                      }`}
                                    >
                                      {row.isPages ? `${val}p` : val}
                                    </span>
                                    <div className="w-full max-w-[54px] h-[3px] rounded-full bg-neutral-200/80 overflow-hidden mt-1">
                                      <motion.div
                                        initial={{ width: '10%' }}
                                        animate={{ width: `${barPct}%` }}
                                        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                        className={`h-full rounded-full ${palette.bar} ${
                                          isLeader || isFocused ? 'opacity-100' : 'opacity-35'
                                        }`}
                                      />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* 3. Seletor Compacto de Clima (1 card interativo no lugar de 3 caixas empilhadas) */}
                  <div className="rounded-2xl bg-neutral-50/85 border border-neutral-200/80 p-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#86868b]">
                        <Sparkles className="w-3 h-3 text-[#1d1d1f]" />
                        <span>Clima de cada livro</span>
                      </span>
                      <span className="text-[10px] text-[#86868b]">Toque para alternar</span>
                    </div>

                    {/* Chips clicáveis com o rótulo curto de ocasião */}
                    <div className="flex flex-wrap gap-1.5">
                      {orderedBooks.map((book, idx) => {
                        const palette = CONTENDER_PALETTES[idx % CONTENDER_PALETTES.length];
                        const scenario = verdict.scenarios.find((s) => s.bookId === book.id);
                        const isSelected = activeMoodBook.id === book.id;

                        return (
                          <button
                            key={`mood-chip-${book.id}`}
                            type="button"
                            onClick={() => {
                              setMoodState({ key: booksKey, id: book.id });
                              if (focusedBookId) {
                                setFocusState({ key: booksKey, id: book.id });
                              }
                            }}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all duration-150 cursor-pointer active:scale-95 ${
                              isSelected
                                ? `${palette.pillActive} shadow-2xs`
                                : 'bg-white border-neutral-200/90 text-[#6e6e73] hover:border-neutral-300'
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${palette.dot}`} />
                            <span className="truncate max-w-[140px]">
                              {scenario?.label || getShortBookLabel(book.title, 16)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Detalhe enxuto apenas do livro selecionado */}
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`mood-detail-${activeMoodBook.id}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                        className="flex items-center justify-between gap-3 pt-1 border-t border-neutral-200/60"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-bold text-[#1d1d1f] truncate">
                              {activeMoodBook.title}
                            </span>
                            {(activeMoodBook.genres || []).slice(0, 2).map((g) => (
                              <span
                                key={g}
                                className="text-[9.5px] font-medium text-[#6e6e73] bg-neutral-200/65 px-1.5 py-0.5 rounded-md"
                              >
                                {g}
                              </span>
                            ))}
                          </div>
                          <p className="text-[11.5px] text-[#515154] leading-snug line-clamp-2">
                            {activeMoodScenario?.reason || activeMoodBook.veredito}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectBook(activeMoodBook)}
                          className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-neutral-100 border border-neutral-200/90 text-[11px] font-bold transition-colors cursor-pointer active:scale-95 ${
                            CONTENDER_PALETTES[activeMoodIndex % CONTENDER_PALETTES.length].badgeText
                          }`}
                        >
                          <span>Ficha</span>
                          <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                        </button>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default DuelModal;
