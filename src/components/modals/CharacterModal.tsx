import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, useAnimate } from 'motion/react';
import {
  X,
  Film,
  BookOpen,
  CheckCircle2,
  Share2,
  User,
  Image as ImageIcon,
  RefreshCw,
  ArrowUpRight,
  Feather,
} from 'lucide-react';
import { BookEvaluation, UserRatingsMap } from '../../types';
import {
  CharacterReading,
  getCharacterMeta,
  getCharacterCover,
  getCharacterBooks,
  getCharacterRecommendedTrio,
  getRelatedCharacters,
  buildEvaluatedTitleSet,
} from '../../data/characterReadings';
import { prefetchBookCovers } from '../../services/imagePrefetch';
import { BookCover } from '../BookCover';
import { MovieThumb } from '../MovieThumb';

interface CharacterModalProps {
  character: CharacterReading | null;
  onClose: () => void;
  existingBooks: BookEvaluation[];
  userRatings?: UserRatingsMap;
  onSelectEvaluatedBook: (book: BookEvaluation) => void;
  onEvaluateRecommendedBook: (rawBook: Partial<BookEvaluation>) => void;
  customCoverUrl?: string;
  characterCustomCovers?: Record<string, string>;
  onUpdateCharacterCover?: (characterId: string, newCoverUrl: string) => void;
  onSelectCharacter?: (character: CharacterReading) => void;
}

const normalizeTitle = (text: string) =>
  (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/gi, '')
    .trim();

export const CharacterModal: React.FC<CharacterModalProps> = ({
  character,
  onClose,
  existingBooks,
  userRatings,
  onSelectEvaluatedBook,
  onEvaluateRecommendedBook,
  customCoverUrl,
  characterCustomCovers,
  onUpdateCharacterCover,
  onSelectCharacter,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [modalShellScope, animateModalShell] = useAnimate();
  const prefersReducedMotion = useReducedMotion();
  const [coverPickerCharId, setCoverPickerCharId] = useState<string | null>(null);
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [showCoverAlert, setShowCoverAlert] = useState(false);
  const [auraPulse, setAuraPulse] = useState(0);
  const [rotationState, setRotationState] = useState<{ charId: string; index: number; spins: number }>({
    charId: '',
    index: 0,
    spins: 0,
  });

  const activeCharId = character?.id || '';
  const isCoverPickerOpen = coverPickerCharId === activeCharId && activeCharId !== '';
  const bookRotationIndex = rotationState.charId === activeCharId ? rotationState.index : 0;
  const spinCount = rotationState.charId === activeCharId ? rotationState.spins : 0;

  // Keyboard Escape listener for seamless dismissal
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const evaluatedSet = useMemo(() => buildEvaluatedTitleSet(existingBooks), [existingBooks]);

  const recommendedBooks = useMemo(() => {
    if (!character) return [];
    return getCharacterRecommendedTrio(character, evaluatedSet, bookRotationIndex);
  }, [character, evaluatedSet, bookRotationIndex]);

  useEffect(() => {
    if (recommendedBooks.length > 0) {
      prefetchBookCovers(
        recommendedBooks.map((b) => b.coverUrl),
        true
      );
    }
  }, [recommendedBooks]);

  const relatedCharacters = useMemo(() => {
    if (!character) return [];
    return getRelatedCharacters(character.id, 2);
  }, [character]);

  // Pré-carrega em segundo plano as capas reservas e os 2 personagens relacionados para troca instantânea
  useEffect(() => {
    if (!character) return;
    const allCharacterBooks = getCharacterBooks(character, evaluatedSet, 12);
    const relatedCovers = relatedCharacters.map(
      (rc) => characterCustomCovers?.[rc.id] || getCharacterCover(rc)
    );
    prefetchBookCovers(
      [...relatedCovers, ...allCharacterBooks.map((b) => b.coverUrl)],
      false
    );
  }, [character, evaluatedSet, relatedCharacters, characterCustomCovers]);

  if (!character) return null;

  const meta = getCharacterMeta(character);
  const activeCoverUrl = customCoverUrl || getCharacterCover(character);

  const findEvaluatedMatch = (rawBook: Partial<BookEvaluation>): BookEvaluation | null => {
    if (!rawBook.title || !existingBooks || existingBooks.length === 0) return null;
    const normTarget = normalizeTitle(rawBook.title);
    const mainTarget = rawBook.title.includes(':')
      ? normalizeTitle(rawBook.title.split(':')[0])
      : normTarget;

    return (
      existingBooks.find((b) => {
        if (rawBook.id && b.id === rawBook.id) return true;
        const normTitle = normalizeTitle(b.title);
        if (normTitle === normTarget) return true;
        if (b.originalTitle && normalizeTitle(b.originalTitle) === normTarget) return true;
        if (b.title.includes(':') || rawBook.title!.includes(':')) {
          const mainTitle = normalizeTitle(b.title.split(':')[0]);
          if (mainTitle.length >= 4 && mainTarget.length >= 4 && mainTitle === mainTarget) {
            return true;
          }
        }
        return false;
      }) || null
    );
  };

  const handleRotateBooks = () => {
    setRotationState((prev) => ({
      charId: character.id,
      index: (prev.charId === character.id ? prev.index : 0) + 1,
      spins: (prev.charId === character.id ? prev.spins : 0) + 1,
    }));
  };

  const handleSwitchCharacter = (nextChar: CharacterReading) => {
    if (!onSelectCharacter || nextChar.id === character.id) return;
    setCoverPickerCharId(null);
    setCustomUrlInput('');
    setAuraPulse((prev) => prev + 1);
    onSelectCharacter(nextChar);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    if (!prefersReducedMotion && modalShellScope.current) {
      animateModalShell(
        modalShellScope.current,
        { y: [0, -5, 0], scale: [1, 1.011, 1] },
        { duration: 0.56, times: [0, 0.32, 1], ease: [0.22, 1, 0.36, 1] }
      );
    }
  };

  const handleApplyCustomCover = () => {
    const trimmed = customUrlInput.trim();
    if (!trimmed) return;
    onUpdateCharacterCover?.(character.id, trimmed);
    setCustomUrlInput('');
    setCoverPickerCharId(null);
    setShowCoverAlert(true);
    setTimeout(() => setShowCoverAlert(false), 2800);
  };

  const handleResetDefaultCover = () => {
    if (character.imageUrl) {
      onUpdateCharacterCover?.(character.id, character.imageUrl);
      setCoverPickerCharId(null);
      setShowCoverAlert(true);
      setTimeout(() => setShowCoverAlert(false), 2800);
    }
  };

  const generateCharacterFichaText = () => {
    const booksList = recommendedBooks
      .map((b, i) => `${i + 1}. ${b.title} (${b.author})`)
      .join('\n');
    const thinkersList = meta.thinkers
      .map((t) => `• ${t.name}: ${t.note}`)
      .join('\n');
    return `🎭 VEREDITO — Ficha de Personagem
👤 Personagem: ${character.name} (${character.source})
💡 Fio Dramático: "${character.thread}"

📝 Sobre o Personagem:
${meta.resumo}

🏛️ Filósofos & Pensadores:
${thinkersList}

🎬 Filmes na Mesma Pegada: ${meta.movieComparisons.slice(0, 3).join(' • ')}

📚 3 Livros Recomendados a partir de ${character.name}:
${booksList}`;
  };

  const copyFichaToClipboard = async () => {
    await navigator.clipboard.writeText(generateCharacterFichaText());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-3 lg:p-4 overflow-hidden">
      {/* Backdrop with smooth opacity fade */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-sm z-10 cursor-pointer"
      />

      {/* Outer Positioning Wrapper — permite o halo Aura Lift respirar além da borda do modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 320,
          mass: 0.85,
        }}
        className="relative w-full max-w-lg md:max-w-4xl lg:max-w-[1080px] xl:max-w-[1160px] z-20 will-change-transform"
      >
        {/* Aura Lift Luminous Halo (dispara suavemente nas cores do novo personagem ao trocar) */}
        {!prefersReducedMotion && auraPulse > 0 && (
          <motion.div
            key={`aura-halo-${auraPulse}`}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.965 }}
            animate={{
              opacity: [0, 0.56, 0.32, 0],
              scale: [0.97, 1.022, 1.01, 1],
            }}
            transition={{
              duration: 0.82,
              times: [0, 0.28, 0.62, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute -inset-2.5 sm:-inset-4 rounded-t-[34px] sm:rounded-[34px] overflow-hidden pointer-events-none -z-10"
            style={{
              filter: 'blur(26px) saturate(1.9) brightness(1.12)',
              transform: 'translate3d(0, 0, 0)',
            }}
          >
            {activeCoverUrl ? (
              <img
                src={activeCoverUrl}
                alt=""
                loading="eager"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-125"
              />
            ) : (
              <div className="w-full h-full siri-gradient-border opacity-70" />
            )}
          </motion.div>
        )}

        {/* Modal Card com leve elevação física Aura Lift (sem remontar filhos) */}
        <div
          ref={modalShellScope}
          className="relative w-full max-h-[92vh] sm:max-h-[88vh] md:max-h-[88vh] lg:max-h-[89vh] bg-[#ffffff] border border-black/[0.08] rounded-t-3xl sm:rounded-3xl shadow-[0_25px_65px_-15px_rgba(0,0,0,0.25)] flex flex-col overflow-hidden text-[#1d1d1f] will-change-transform"
        >
          {/* Reflexo sutil na borda superior durante o Aura Lift */}
          {!prefersReducedMotion && auraPulse > 0 && (
            <motion.div
              key={`aura-rim-${auraPulse}`}
              aria-hidden="true"
              initial={{ opacity: 0, x: '-25%' }}
              animate={{ opacity: [0, 0.85, 0], x: ['-25%', '25%', '60%'] }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-40"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 20%, rgba(99,102,241,0.55) 45%, rgba(245,158,11,0.55) 60%, transparent 100%)',
              }}
            />
          )}
        {/* Cover Change Success Alert */}
        <AnimatePresence>
          {showCoverAlert && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.94 }}
              transition={{ type: 'spring', damping: 25, stiffness: 420 }}
              className="absolute top-3 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#1d1d1f] text-white shadow-xl flex items-center gap-2 text-xs font-semibold border border-white/10 pointer-events-none select-none"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Capa do personagem atualizada!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimalist Top Action Bar */}
        <div className="flex items-center justify-end px-6 pt-3.5 pb-2 md:pt-2.5 md:pb-1 bg-[#ffffff]/90 backdrop-blur-lg sticky top-0 z-20">
          <div className="flex items-center gap-1.5">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={copyFichaToClipboard}
              title="Copiar Ficha do Personagem"
              className="p-2 rounded-full hover:bg-neutral-100 text-[#86868b] hover:text-[#1d1d1f] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={onClose}
              aria-label="Fechar"
              className="p-2 rounded-full hover:bg-neutral-100 text-[#86868b] hover:text-[#1d1d1f] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Scrollable Content: 12-Column Editorial Grid on Desktop, Single Column on Mobile */}
        <div
          ref={scrollContainerRef}
          className="overflow-y-auto px-5 sm:px-6 md:px-8 py-4 sm:py-5 md:pt-2 md:pb-5 hide-scrollbar flex-1"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={character.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.985, filter: 'blur(4px)' }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, scale: 0.992, filter: 'blur(3px)' }
              }
              transition={{
                duration: prefersReducedMotion ? 0.12 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col md:grid md:grid-cols-12 md:gap-7 lg:gap-8 items-start md:items-stretch"
            >
              {/* Left Column (Desktop Hero: 3D Character Portrait, Cover Tools & 2 Related Thumbnails) */}
              <div className="w-full md:col-span-4 lg:col-span-3">
                <div className="w-full flex flex-col items-center space-y-3.5 md:sticky md:top-0 md:justify-start md:pt-1">
                  {/* Extra-Large Clean 3D Portrait Cover + Subtle Aura Glow on Switch */}
                  <div className="relative w-48 sm:w-56 md:w-full max-w-[260px] md:max-w-[232px] mx-auto">
                    {!prefersReducedMotion && auraPulse > 0 && activeCoverUrl && (
                      <motion.div
                        key={`cover-aura-${auraPulse}`}
                        aria-hidden="true"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: [0, 0.48, 0], scale: [0.94, 1.06, 1.02] }}
                        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute -inset-2.5 rounded-3xl overflow-hidden pointer-events-none -z-10"
                        style={{ filter: 'blur(18px) saturate(1.5)' }}
                      >
                        <img
                          src={activeCoverUrl}
                          alt=""
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    )}
                    <BookCover
                      title={character.name}
                      author={character.source}
                      coverUrl={activeCoverUrl}
                    />
                  </div>

                {/* Cover Controls */}
                <div className="w-full max-w-[260px] md:max-w-[232px] flex items-center justify-between gap-2 mx-auto">
                  <span className="px-2.5 py-1 bg-neutral-100 border border-neutral-200/90 rounded-lg text-[10px] font-semibold text-[#86868b] truncate max-w-[125px]">
                    {character.source}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setCoverPickerCharId((prev) => (prev === character.id ? null : character.id))
                    }
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200/80 border border-neutral-200/90 text-[10px] font-semibold text-[#1d1d1f] transition-all cursor-pointer active:scale-95 shadow-2xs"
                    title="Alterar imagem do personagem"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#86868b]" />
                    <span>{isCoverPickerOpen ? 'Fechar capa' : 'Alterar capa'}</span>
                  </button>
                </div>

                {/* Custom Image URL Drawer */}
                <AnimatePresence>
                  {isCoverPickerOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                      className="w-full max-w-[260px] md:max-w-[232px] mx-auto p-3 rounded-2xl bg-neutral-50/95 border border-neutral-200/90 space-y-2 shadow-xs overflow-hidden"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#1d1d1f]">
                          Imagem do Personagem
                        </span>
                        {customCoverUrl && customCoverUrl !== character.imageUrl && (
                          <button
                            type="button"
                            onClick={handleResetDefaultCover}
                            className="text-[10px] font-semibold text-[#86868b] hover:text-[#1d1d1f] cursor-pointer"
                          >
                            Restaurar padrão
                          </button>
                        )}
                      </div>

                      <div className="space-y-1.5 pt-0.5">
                        <label className="text-[10px] font-semibold text-[#86868b] block">
                          Cole o link direto da imagem:
                        </label>
                        <div className="flex gap-1.5">
                          <input
                            type="url"
                            value={customUrlInput}
                            onChange={(e) => setCustomUrlInput(e.target.value)}
                            placeholder="https://exemplo.com/foto.jpg"
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                            enterKeyHint="done"
                            className="flex-1 px-2.5 py-1 text-[16px] sm:text-xs bg-white border border-neutral-200/90 rounded-lg text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:border-black"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={handleApplyCustomCover}
                            disabled={!customUrlInput.trim()}
                            className="px-2.5 py-1 text-[11px] font-bold bg-[#1d1d1f] text-white rounded-lg hover:bg-black disabled:opacity-40 cursor-pointer"
                          >
                            Salvar
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 2 Miniaturas de Personagens Relacionados — navegação direta sem fechar o modal */}
                {onSelectCharacter && relatedCharacters.length > 0 && (
                  <div className="w-full max-w-[320px] md:max-w-[232px] mx-auto pt-1 space-y-1.5">
                    <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#86868b] text-center md:text-left">
                      Relacionados
                    </span>

                    {/* Desktop: 2 miniaturas squircle sem borda */}
                    <div className="hidden md:grid grid-cols-2 gap-2.5">
                      {relatedCharacters.map((rel) => {
                        const relCover =
                          characterCustomCovers?.[rel.id] || getCharacterCover(rel);
                        return (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => handleSwitchCharacter(rel)}
                            title={`Ir para ${rel.name} (${rel.source})`}
                            className="group relative aspect-[4/5] w-full squircle-thumb overflow-hidden bg-neutral-100 border-0 outline-none shadow-[0_4px_14px_rgba(0,0,0,0.08)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.14)] focus-visible:ring-2 focus-visible:ring-black/15 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer text-left select-none"
                          >
                            {relCover ? (
                              <img
                                src={relCover}
                                alt={rel.name}
                                loading="eager"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                              />
                            ) : (
                              <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
                                <User className="w-5 h-5 text-neutral-500" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/12 to-transparent pointer-events-none" />
                            <span className="absolute top-2 right-2 w-4.5 h-4.5 rounded-full bg-black/40 backdrop-blur-xs text-white/95 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                              <ArrowUpRight className="w-2.5 h-2.5 stroke-[2.5]" />
                            </span>
                            <div className="absolute inset-x-2 bottom-2 pointer-events-none">
                              <span className="block text-[10.5px] font-bold text-white leading-tight truncate drop-shadow">
                                {rel.name}
                              </span>
                              <span className="block text-[8.5px] font-medium text-white/80 truncate leading-tight">
                                {rel.source}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Mobile: 2 miniaturas horizontais compactas logo abaixo da capa */}
                    <div className="grid grid-cols-2 gap-2 md:hidden">
                      {relatedCharacters.map((rel) => {
                        const relCover =
                          characterCustomCovers?.[rel.id] || getCharacterCover(rel);
                        return (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => handleSwitchCharacter(rel)}
                            title={`Ir para ${rel.name} (${rel.source})`}
                            className="flex items-center gap-2 p-1.5 pr-2.5 rounded-2xl bg-neutral-50 hover:bg-neutral-100 border border-neutral-200/75 active:scale-[0.97] transition-all cursor-pointer text-left min-w-0 select-none"
                          >
                            <div className="w-9 h-11 squircle-thumb-sm overflow-hidden bg-neutral-100 shrink-0 shadow-[0_2px_6px_rgba(0,0,0,0.08)]">
                              {relCover ? (
                                <img
                                  src={relCover}
                                  alt={rel.name}
                                  loading="eager"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full bg-neutral-200 flex items-center justify-center">
                                  <User className="w-3.5 h-3.5 text-neutral-500" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="block text-[11px] font-bold text-[#1d1d1f] truncate leading-tight">
                                {rel.name}
                              </span>
                              <span className="block text-[9.5px] text-[#86868b] truncate leading-tight mt-0.5">
                                {rel.source}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column (Header, Fio Dramático, Resumo, Filmes Relacionados, 3 Livros Recomendados) */}
            <div className="w-full md:col-span-8 lg:col-span-9 space-y-4 md:space-y-3.5 min-w-0 mt-5 md:mt-0">
              {/* Header: Archetype Tags, Character Name, Source Work */}
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                  {meta.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-neutral-100 border border-neutral-200/80 text-[#86868b]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-xl sm:text-2xl md:text-[26px] font-extrabold tracking-tight text-[#1d1d1f] leading-tight">
                  {character.name}
                </h2>
                <p className="text-sm md:text-[15px] font-semibold text-[#86868b]">
                  {character.source}
                </p>
              </div>

              {/* Fio Dramático Banner (same visual card language as Veredito Crítico) */}
              <div className="p-3.5 md:p-4 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100/70 border border-neutral-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                <div className="space-y-1 flex-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#86868b] block">
                    Núcleo & Fio Dramático
                  </span>
                  <p className="text-sm md:text-[15px] font-semibold text-[#1d1d1f] italic leading-snug">
                    "{character.thread}"
                  </p>
                </div>
              </div>

              {/* Leve Resumo sobre o Personagem + Filmes Relacionados / Mesma Pegada (lado a lado no PC) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
                {/* Sobre o Personagem */}
                <div className="flex flex-col space-y-1.5 lg:col-span-7">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#86868b]">
                    <User className="w-3.5 h-3.5 text-[#1d1d1f]" />
                    <span>Sobre o Personagem</span>
                  </div>
                  <p className="flex-1 text-xs sm:text-sm text-[#1d1d1f] leading-relaxed bg-neutral-50 p-3.5 rounded-xl border border-neutral-200/70">
                    {meta.resumo}
                  </p>
                </div>

                {/* Filmes Relacionados ou com a Mesma Pegada */}
                <div className="lg:col-span-5 p-3.5 rounded-2xl bg-neutral-50/90 border border-neutral-200/80 flex flex-col justify-between space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1d1d1f] min-w-0">
                      <Film className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                      <span className="truncate">Filmes na Mesma Pegada</span>
                    </div>
                    <span className="text-[10px] text-[#86868b] font-medium shrink-0">
                      {Math.min(3, meta.movieComparisons.length)}{' '}
                      {Math.min(3, meta.movieComparisons.length) === 1 ? 'filme' : 'filmes'}
                    </span>
                  </div>

                  {/* Single Row of 3 Movie Thumbnails */}
                  <div className="grid grid-cols-3 gap-2">
                    {meta.movieComparisons.slice(0, 3).map((movie, i) => (
                      <MovieThumb key={`${character.id}-movie-${i}-${movie}`} title={movie} />
                    ))}
                  </div>
                </div>
              </div>

              {/* 3 Livros Recomendados a partir do Personagem */}
              <div className="space-y-2.5 pt-0.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#86868b]">
                    <BookOpen className="w-3.5 h-3.5 text-[#1d1d1f]" />
                    <span>3 Livros Recomendados a partir dele</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleRotateBooks}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#6e6e73] hover:text-[#1d1d1f] bg-neutral-100 hover:bg-neutral-200/75 border border-neutral-200/80 transition-all cursor-pointer active:scale-95 select-none"
                    title="Trocar os 3 livros recomendados deste personagem"
                  >
                    <RefreshCw
                      className="w-3 h-3 transition-transform duration-300 ease-out"
                      style={{ transform: `rotate(${spinCount * 180}deg)` }}
                    />
                    <span>Trocar trio</span>
                  </button>
                </div>

                <motion.div
                  key={recommendedBooks.map((b) => b.id || b.title).join('|')}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                >
                  {recommendedBooks.map((recBook, idx) => {
                    const evaluatedMatch = findEvaluatedMatch(recBook);
                    const userRating = evaluatedMatch
                      ? userRatings?.[evaluatedMatch.id]?.rating
                      : undefined;

                    return (
                      <div
                        key={recBook.id || `${character.id}-rec-${idx}`}
                        onClick={() => {
                          if (evaluatedMatch) {
                            onSelectEvaluatedBook(evaluatedMatch);
                          } else {
                            onEvaluateRecommendedBook(recBook);
                          }
                        }}
                        className="p-3 rounded-2xl bg-neutral-50 hover:bg-neutral-100/85 border border-neutral-200/80 hover:border-neutral-300 transition-all cursor-pointer group flex flex-col justify-between gap-2.5 shadow-2xs active:scale-[0.98] select-none"
                      >
                        <div className="flex items-start gap-3">
                          {/* Book Cover */}
                          <div className="w-14 sm:w-15 shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5">
                            <BookCover
                              title={recBook.title || 'Livro'}
                              author={recBook.author || ''}
                              coverUrl={evaluatedMatch?.coverUrl || recBook.coverUrl}
                              notaEncaixe={evaluatedMatch?.notaEncaixe}
                              userRating={userRating}
                              enable3d={false}
                              eager
                            />
                          </div>

                          {/* Title, Author, Pages & Status Badge */}
                          <div className="flex-1 min-w-0 space-y-1">
                            <h4 className="text-xs sm:text-[13px] font-bold text-[#1d1d1f] group-hover:text-black line-clamp-2 leading-snug tracking-tight">
                              {recBook.title}
                            </h4>
                            <p className="text-[11px] text-[#86868b] truncate">
                              {recBook.author}
                            </p>

                            <div className="flex items-center gap-1.5 pt-0.5 flex-wrap">
                              {recBook.pages ? (
                                <span className="text-[9.5px] font-score font-semibold text-[#6e6e73] bg-neutral-200/70 px-1.5 py-0.5 rounded-md">
                                  {recBook.pages} págs
                                </span>
                              ) : null}

                              {evaluatedMatch ? (
                                <span className="inline-flex items-center gap-0.5 text-[9.5px] font-bold text-emerald-800 bg-emerald-100/90 border border-emerald-200/80 px-1.5 py-0.5 rounded-md">
                                  <span>Ver Ficha</span>
                                  <ArrowUpRight className="w-2.5 h-2.5" />
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-0.5 text-[9.5px] font-bold text-[#1d1d1f] bg-white border border-neutral-200/90 group-hover:bg-[#1d1d1f] group-hover:text-white group-hover:border-[#1d1d1f] transition-colors px-1.5 py-0.5 rounded-md shadow-3xs">
                                  <span>Avaliar</span>
                                  <ArrowUpRight className="w-2.5 h-2.5" />
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Short subtle book premise */}
                        {recBook.resumo && (
                          <p className="text-[11px] text-[#515154] leading-relaxed line-clamp-2 border-t border-neutral-200/60 pt-2">
                            {recBook.resumo}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              </div>

              {/* Pensadores em Sintonia — Seção discreta abaixo das indicações de livros */}
              {meta.thinkers && meta.thinkers.length > 0 && (
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#86868b]">
                    <Feather className="w-3.5 h-3.5 text-[#1d1d1f]" />
                    <span>Pensadores em Sintonia</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {meta.thinkers.map((thinker, idx) => (
                      <div
                        key={idx}
                        className="px-3.5 py-2.5 rounded-xl bg-neutral-50/80 border border-neutral-200/70 space-y-0.5"
                      >
                        <span className="block text-xs font-bold text-[#1d1d1f] tracking-tight">
                          {thinker.name}
                        </span>
                        <p className="text-[11px] text-[#6e6e73] leading-snug">
                          {thinker.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
          </AnimatePresence>
        </div>
        </div>
      </motion.div>
    </div>
  );
};
