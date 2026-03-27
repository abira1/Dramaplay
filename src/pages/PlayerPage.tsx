import React, { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeftIcon,
  PlayIcon,
  StarIcon,
  HeadphonesIcon,
  HeartIcon,
  CheckIcon,
  PlusIcon,
  TvIcon,
  ServerIcon,
  ChevronRightIcon,
  FlameIcon,
  LoaderIcon,
  Maximize2Icon,
  FilmIcon,
  MonitorPlayIcon,
  ShieldCheckIcon,
  CheckCircle2Icon } from
'lucide-react';
import { allContent, genreColors } from '../data/content';
import { ContentItem } from '../types';
import { useMovieDetail } from '../hooks/useApiSearch';
import { useRelatedContent } from '../hooks/useSectionData';
import { useAdBlocker, useClickShield } from '../hooks/useAdBlocker';
import { getStreamUrl, STREAM_PROVIDERS } from '../services/api';
interface PlayerPageProps {
  movieId: number;
  imdbId?: string | null;
  onClose: () => void;
  onMovieClick: (id: number, imdbId?: string) => void;
  isInWatchlist: (id: number) => boolean;
  toggleWatchlist: (item: ContentItem) => void;
}
export function PlayerPage({
  movieId,
  imdbId,
  onClose,
  onMovieClick,
  isInWatchlist,
  toggleWatchlist
}: PlayerPageProps) {
  // Activate ad blocker
  useAdBlocker();
  const { isShieldActive, handleShieldClick, resetShield, remainingClicks } =
  useClickShield(2);
  const localItem = allContent.find((i) => i.id === movieId);
  // For TMDB items: imdbId may be undefined, so use movieId (which IS the TMDB ID) to fetch details
  const detailQueryId = imdbId || localItem?.imdbId || String(movieId);
  const { detail, isLoading } = useMovieDetail(detailQueryId);
  // Resolve the IMDB ID: prefer prop > local item > fetched detail (from TMDB external_ids)
  const resolvedImdbId = imdbId || localItem?.imdbId || detail?.imdbId || null;
  const item = useMemo(() => {
    const base =
    localItem ||
    {
      id: movieId,
      title: 'Loading...',
      year: 2024,
      country: 'Unknown',
      rating: 0,
      type: 'Movie',
      genres: [],
      poster: `https://picsum.photos/seed/${movieId}/600/900`,
      banner: `https://picsum.photos/seed/${movieId}b/1200/400`,
      description: '',
      videoUrl: '',
      views: 0,
      imdbId: resolvedImdbId || undefined
    } as ContentItem;
    if (!detail) return base;
    return {
      ...base,
      title: detail.title || base.title,
      description: detail.description || base.description,
      rating: detail.rating || base.rating,
      genres:
      detail.genres && detail.genres.length > 0 ? detail.genres : base.genres,
      poster: detail.poster || base.poster,
      type: detail.type || base.type,
      contentRating: detail.contentRating || base.contentRating,
      actors: detail.actors || base.actors,
      directors: detail.directors || base.directors,
      runtime: detail.runtime || base.runtime,
      country: detail.country || base.country,
      imdbId: resolvedImdbId || base.imdbId
    } as ContentItem;
  }, [localItem, detail, movieId, resolvedImdbId]);
  // Determine if this is a series
  const isSeries = item.type === 'Series';
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<'video' | 'comment'>('video');
  const [activeSubTab, setActiveSubTab] = useState<'episodes' | 'server'>(
    isSeries ? 'episodes' : 'server'
  );
  const [activeEp, setActiveEp] = useState(1);
  const [activeSeason, setActiveSeason] = useState(1);
  const [activeServer, setActiveServer] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [activeSheet, setActiveSheet] = useState<'story' | 'episodes' | null>(
    null
  );
  const [showControls, setShowControls] = useState(true);
  // Enhanced loading states
  const [isVideoLoading, setIsVideoLoading] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loadStatus, setLoadStatus] = useState<
    'connecting' | 'loading' | 'buffering' | 'ready' | 'done'>(
    'connecting');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef(0);
  const totalEps = item.episodes || (isSeries ? 24 : 1);
  const inWatchlist = isInWatchlist(item.id);
  // Update sub-tab default when type changes (e.g. after API detail loads)
  useEffect(() => {
    if (!isSeries) {
      setActiveSubTab('server');
    }
  }, [isSeries]);
  // Auto-play on mount if IMDB ID is available (wait for resolution)
  useEffect(() => {
    if (resolvedImdbId && !isPlaying) {
      setIsVideoLoading(true);
      setIsPlaying(true);
      startProgressSimulation();
    }
  }, [resolvedImdbId]);
  // Simulated progress loader
  const startProgressSimulation = useCallback(() => {
    setLoadProgress(0);
    setLoadStatus('connecting');
    setIframeLoaded(false);
    progressRef.current = 0;
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    progressTimerRef.current = setInterval(() => {
      const current = progressRef.current;
      if (current < 20) {
        // Fast initial connection phase
        progressRef.current = Math.min(current + 3 + Math.random() * 4, 20);
        setLoadStatus('connecting');
      } else if (current < 55) {
        // Medium loading phase
        progressRef.current = Math.min(current + 1.5 + Math.random() * 2, 55);
        setLoadStatus('loading');
      } else if (current < 80) {
        // Slow buffering phase — waits for iframe onLoad
        progressRef.current = Math.min(current + 0.3 + Math.random() * 0.5, 80);
        setLoadStatus('buffering');
      }
      // Stops at 80 until iframe actually loads
      setLoadProgress(Math.round(progressRef.current));
    }, 200);
  }, []);
  const completeLoading = useCallback(() => {
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    // Quick jump to 100%
    const jumpToComplete = () => {
      const current = progressRef.current;
      if (current < 100) {
        progressRef.current = Math.min(current + 8, 100);
        setLoadProgress(Math.round(progressRef.current));
        requestAnimationFrame(jumpToComplete);
      } else {
        setLoadStatus('ready');
        // Brief "Ready" state, then hide overlay
        setTimeout(() => {
          setLoadStatus('done');
          setIsVideoLoading(false);
        }, 800);
      }
    };
    jumpToComplete();
  }, []);
  // When iframe fires onLoad, complete the progress
  const handleIframeLoad = useCallback(() => {
    setIframeLoaded(true);
    completeLoading();
  }, [completeLoading]);
  // Cleanup progress timer
  useEffect(() => {
    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, []);
  // Build the real streaming URL — uses resolved IMDB ID
  const streamUrl = useMemo(() => {
    if (!resolvedImdbId) return '';
    return getStreamUrl(
      resolvedImdbId,
      item.type || 'Movie',
      activeServer,
      activeSeason,
      activeEp
    );
  }, [resolvedImdbId, item.type, activeServer, activeSeason, activeEp]);
  const handlePlay = () => {
    if (!resolvedImdbId) {
      alert('Fetching stream info... Please wait a moment and try again.');
      return;
    }
    setIsVideoLoading(true);
    setIsPlaying(true);
    startProgressSimulation();
  };
  const handleServerSwitch = (serverIndex: number) => {
    setActiveServer(serverIndex);
    if (isPlaying) {
      setIsVideoLoading(true);
      startProgressSimulation();
    }
    resetShield(); // Reset click shield on server change
  };
  const handleEpisodeChange = (ep: number) => {
    setActiveEp(ep);
    if (isPlaying) {
      setIsVideoLoading(true);
      startProgressSimulation();
    }
    resetShield(); // Reset click shield on episode change
  };
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: item.title,
        url: window.location.href
      });
    } else {
      alert('Link Copied!');
    }
  };
  const renderEpisodes = (isGrid = false) => {
    return Array.from(
      {
        length: totalEps
      },
      (_, i) => i + 1
    ).map((ep) => {
      const isActive = ep === activeEp;
      return (
        <div
          key={ep}
          onClick={() => {
            handleEpisodeChange(ep);
            if (isGrid) setActiveSheet(null);
          }}
          className={`
            min-w-[38px] h-[36px] bg-[#1a1a1a] border flex items-center justify-center rounded-md text-[11px] font-bold shrink-0 cursor-pointer transition-all duration-200
            ${isActive ? 'border-[var(--main-blue)] text-[var(--main-blue)] shadow-[0_0_8px_var(--main-blue)]' : 'border-[#222] text-[#888]'}
          `}>

          {isActive ?
          <div className="wave-anim">
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
            </div> :
          ep < 10 ?
          `0${ep}` :

          ep
          }
        </div>);

    });
  };
  const { items: relatedItems, isLoading: relatedLoading } = useRelatedContent(
    item.genres || [],
    resolvedImdbId || String(movieId)
  );
  const displayRelated =
  relatedItems.length > 0 ?
  relatedItems :
  allContent.filter((i) => i.id !== item.id).slice(0, 6);
  const getStatusText = () => {
    switch (loadStatus) {
      case 'connecting':
        return 'Connecting to server...';
      case 'loading':
        return 'Loading stream...';
      case 'buffering':
        return 'Buffering content...';
      case 'ready':
        return 'Ready to play!';
      default:
        return '';
    }
  };
  return (
    <div className="fixed inset-0 bg-[#0d0d0d] z-[5000] overflow-y-auto w-full h-full">
      {/* Back button - always visible, more subtle during playback */}
      <button
        onClick={onClose}
        className={`absolute top-3 left-3 bg-black/60 text-white border-none w-9 h-9 rounded-full flex items-center justify-center cursor-pointer z-[5001] transition-all duration-300 hover:bg-white/20 ${isPlaying ? 'opacity-50 hover:opacity-100' : 'opacity-80'}`}>

        <ChevronLeftIcon size={20} />
      </button>

      <div className="max-w-[800px] mx-auto p-2.5 px-4 pb-4">
        {/* Video Player Area */}
        <div
          className="w-full aspect-video bg-black rounded-xl overflow-hidden relative mt-0 group"
          onClick={() => !isPlaying && handlePlay()}
          data-player-container>

          {isPlaying && streamUrl ?
          <>
              {/* Progress-based loading overlay */}
              <AnimatePresence>
                {isVideoLoading &&
              <motion.div
                initial={{
                  opacity: 0
                }}
                animate={{
                  opacity: 1
                }}
                exit={{
                  opacity: 0
                }}
                transition={{
                  duration: 0.3
                }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-black z-20">

                    {/* Background poster */}
                    <img
                  src={item.poster}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover opacity-15 blur-sm scale-105" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/50" />

                    {/* Loading content */}
                    <div className="relative z-10 flex flex-col items-center w-full max-w-[240px] px-6">
                      {/* Percentage circle */}
                      <div className="relative w-20 h-20 mb-4">
                        {/* Background ring */}
                        <svg
                      className="w-full h-full -rotate-90"
                      viewBox="0 0 80 80">

                          <circle
                        cx="40"
                        cy="40"
                        r="34"
                        fill="none"
                        stroke="#1a1a2e"
                        strokeWidth="4" />

                          <circle
                        cx="40"
                        cy="40"
                        r="34"
                        fill="none"
                        stroke={
                        loadStatus === 'ready' ?
                        '#2ecc71' :
                        'var(--main-blue)'
                        }
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 34}`}
                        strokeDashoffset={`${2 * Math.PI * 34 * (1 - loadProgress / 100)}`}
                        className="transition-all duration-300" />

                        </svg>
                        {/* Center content */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          {loadStatus === 'ready' ?
                      <motion.div
                        initial={{
                          scale: 0
                        }}
                        animate={{
                          scale: 1
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 15
                        }}>

                              <CheckCircle2Icon
                          size={28}
                          className="text-[#2ecc71]" />

                            </motion.div> :

                      <span className="text-white font-bold text-lg tabular-nums">
                              {loadProgress}
                              <span className="text-[10px] text-white/50">
                                %
                              </span>
                            </span>
                      }
                        </div>
                      </div>

                      {/* Status text */}
                      <motion.span
                    key={loadStatus}
                    initial={{
                      opacity: 0,
                      y: 5
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    className={`text-xs font-semibold mb-1.5 ${loadStatus === 'ready' ? 'text-[#2ecc71]' : 'text-white/70'}`}>

                        {getStatusText()}
                      </motion.span>

                      {/* Server name */}
                      <span className="text-white/30 text-[10px]">
                        {STREAM_PROVIDERS[activeServer]?.name}
                      </span>

                      {/* Progress bar */}
                      <div className="w-full h-1 bg-[#1a1a2e] rounded-full mt-4 overflow-hidden">
                        <motion.div
                      className="h-full rounded-full"
                      style={{
                        width: `${loadProgress}%`,
                        background:
                        loadStatus === 'ready' ?
                        '#2ecc71' :
                        'linear-gradient(90deg, var(--main-blue), #5bc0eb)'
                      }}
                      transition={{
                        duration: 0.2
                      }} />

                      </div>
                    </div>
                  </motion.div>
              }
              </AnimatePresence>

              <iframe
              key={streamUrl}
              src={streamUrl}
              className="w-full h-full border-none"
              allowFullScreen
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              referrerPolicy="origin"
              onLoad={handleIframeLoad} />


              {/* Click shield — now with visual hint */}
              {isShieldActive && !isVideoLoading &&
            <div
              onClick={handleShieldClick}
              className="absolute inset-0 z-10 cursor-pointer flex items-center justify-center">

                  <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                className="bg-black/60 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 border border-white/10 shadow-lg">

                    <PlayIcon size={14} className="text-white fill-white" />
                    <span className="text-white text-xs font-medium">
                      Tap to play
                    </span>
                  </motion.div>
                </div>
            }
            </> :

          <>
              <img
              src={item.poster}
              alt={item.title}
              className="w-full h-full object-cover opacity-40 blur-[2px] scale-105" />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 z-10 cursor-pointer">
                <motion.div
                whileHover={{
                  scale: 1.1
                }}
                whileTap={{
                  scale: 0.95
                }}
                className="w-16 h-16 bg-[var(--main-blue)]/20 rounded-full flex items-center justify-center backdrop-blur-md border border-[var(--main-blue)]/40 shadow-[0_0_30px_rgba(29,155,240,0.3)]">

                  <PlayIcon className="text-white fill-white ml-1" size={28} />
                </motion.div>
                <span className="text-white/90 text-sm font-semibold tracking-wide">
                  {resolvedImdbId ?
                'Play Now' :
                isLoading ?
                'Loading stream info...' :
                'No stream available'}
                </span>
                {item.runtime &&
              <span className="text-white/40 text-[10px]">
                    {item.runtime}
                  </span>
              }
              </div>
              {resolvedImdbId &&
            <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white/60 text-[9px] px-2.5 py-1 rounded-md z-10 flex items-center gap-1.5">
                  <ServerIcon size={9} />
                  {STREAM_PROVIDERS[activeServer]?.name || 'VidSrc'}
                </div>
            }
            </>
          }
        </div>

        {/* Now Playing Info Bar */}
        {isPlaying &&
        <motion.div
          initial={{
            opacity: 0,
            y: -5
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="flex items-center justify-between px-3 py-2 mt-1 bg-[#111] rounded-lg border border-[#1a1a1a]">

            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[10px] text-white/70 font-medium">
                Now Playing
              </span>
              <span className="text-[10px] text-[var(--main-blue)] font-bold">
                {isSeries ?
              `S${activeSeason}:E${activeEp}` :
              item.runtime || 'Movie'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                <ShieldCheckIcon size={9} className="text-emerald-400" />
                <span className="text-[8px] text-emerald-400 font-bold">
                  AD BLOCK
                </span>
              </div>
              <span className="text-[9px] text-white/40">
                {STREAM_PROVIDERS[activeServer]?.name}
              </span>
              <Maximize2Icon size={11} className="text-white/30" />
            </div>
          </motion.div>
        }

        {/* Main Tabs */}
        <div className="flex gap-6 border-b border-[#1a1a1a] px-4 py-3 mt-1">
          <div
            className={`text-sm font-bold cursor-pointer relative ${activeTab === 'video' ? 'text-[var(--main-blue)]' : 'text-[#777]'}`}
            onClick={() => setActiveTab('video')}>

            Video
            {activeTab === 'video' &&
            <div className="absolute -bottom-[13px] left-0 w-full h-0.5 bg-[var(--main-blue)]" />
            }
          </div>
          <div
            className={`text-sm font-bold cursor-pointer relative ${activeTab === 'comment' ? 'text-[var(--main-blue)]' : 'text-[#777]'}`}
            onClick={() => setActiveTab('comment')}>

            Comment{' '}
            <span className="text-[10px] ml-1 text-[var(--main-blue)] font-extrabold">
              17
            </span>
            {activeTab === 'comment' &&
            <div className="absolute -bottom-[13px] left-0 w-full h-0.5 bg-[var(--main-blue)]" />
            }
          </div>
        </div>

        {/* Video Tab Content */}
        {activeTab === 'video' &&
        <div className="block">
            {/* Info Container */}
            <div className="flex gap-4 m-2.5 mx-4 mt-2.5 items-start relative">
              <img
              src={item.poster}
              className="w-[90px] h-[135px] rounded-lg object-cover border border-[#222]"
              alt="poster" />

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-lg font-bold text-white">{item.title}</h1>
                  {isSeries ?
                <span className="bg-[var(--main-blue)]/20 text-[var(--main-blue)] text-[8px] font-bold px-1.5 py-0.5 rounded border border-[var(--main-blue)]/30">
                      SERIES
                    </span> :

                <span className="bg-amber-500/20 text-amber-400 text-[8px] font-bold px-1.5 py-0.5 rounded border border-amber-500/30">
                      MOVIE
                    </span>
                }
                </div>

                {isLoading ?
              <div className="space-y-2 mt-2">
                    <div className="h-3 w-3/4 bg-[#1c1e24] animate-pulse rounded"></div>
                    <div className="h-3 w-1/2 bg-[#1c1e24] animate-pulse rounded"></div>
                    <div className="h-3 w-2/3 bg-[#1c1e24] animate-pulse rounded"></div>
                  </div> :

              <>
                    <div className="flex items-center text-xs text-[#ccc] mb-1.5 font-normal flex-wrap gap-y-1">
                      <StarIcon
                    size={11}
                    className="text-[var(--star-yellow)] fill-[var(--star-yellow)] mr-1" />

                      <span>{item.rating || 'N/A'}</span>
                      <div className="h-3 w-[1px] bg-[#444] mx-1.5" />
                      <span>{item.year}</span>
                      {item.contentRating &&
                  <>
                          <div className="h-3 w-[1px] bg-[#444] mx-1.5" />
                          <span className="bg-[#333] px-1 rounded text-[9px] font-bold">
                            {item.contentRating}
                          </span>
                        </>
                  }
                      {item.runtime &&
                  <>
                          <div className="h-3 w-[1px] bg-[#444] mx-1.5" />
                          <span>{item.runtime}</span>
                        </>
                  }
                      {item.country && item.country !== 'Unknown' &&
                  <>
                          <div className="h-3 w-[1px] bg-[#444] mx-1.5" />
                          <span>{item.country}</span>
                        </>
                  }
                    </div>

                    <div className="flex gap-1 my-1.5 flex-wrap max-h-6 overflow-hidden">
                      {item.genres.map((g) =>
                  <span
                    key={g}
                    className={`genre-badge ${genreColors[g] || 'action'}`}>

                          {g}
                        </span>
                  )}
                    </div>

                    <div className="text-[11px] text-[#ccc] my-1 flex items-center gap-1 flex-wrap">
                      {item.directors && item.directors.length > 0 ?
                  <span>Dir: {item.directors.join(', ')}</span> :

                  <>
                          by Developer
                          <svg
                      className="w-3.5 h-3.5 fill-[var(--main-blue)]"
                      viewBox="0 0 24 24">

                            <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.97-.81-4.08s-2.69-1.27-4.08-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.98-.2-4.08.81s-1.27 2.69-.81 4.08c-1.31.67-2.19 1.91-2.19 3.34s.88 2.67 2.19 3.34c-.46 1.39-.21 2.97.8 4.08s2.69 1.27 4.08.81c.66 1.31 1.91 2.19 3.34 2.19s2.67-.88 3.34-2.19c1.39.46 2.97.2 4.08-.81s1.27-2.69.81-4.08c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.35-6.2 6.78z"></path>
                          </svg>
                        </>
                  }
                    </div>

                    {item.actors && item.actors.length > 0 &&
                <div className="text-[10px] text-[#888] my-1 truncate w-full pr-4">
                        {item.actors.slice(0, 3).join(', ')}
                      </div>
                }

                    <div
                  className="flex items-center cursor-pointer mt-1"
                  onClick={() => alert('Thanks for rating!')}>

                      <StarIcon
                    size={16}
                    className="text-[var(--star-yellow)] mr-1" />

                      <span className="text-[#aaa] text-xs font-normal">
                        Rate now
                      </span>
                    </div>
                  </>
              }
              </div>
              <div
              className="absolute right-0 bottom-2 text-[11px] text-[#555] cursor-pointer flex items-center"
              onClick={() => setActiveSheet('story')}>

                More Info <ChevronRightIcon size={12} className="ml-0.5" />
              </div>
            </div>

            {/* Action Row */}
            <div className="grid grid-cols-4 gap-2 mx-4 my-1.5 mb-2.5 text-center border-t border-[#1a1a1a] pt-3">
              <div
              className="text-[#888] cursor-pointer text-[8px] font-semibold"
              onClick={() => alert('Trailer popup active')}>

                <div className="w-[30px] h-[30px] flex items-center justify-center bg-[#181818] border border-[#222] rounded-full text-white text-[13px] mx-auto mb-1 transition-all duration-300">
                  <PlayIcon size={13} className="fill-white" />
                </div>
                Trailer
              </div>
              <div
              className={`cursor-pointer text-[8px] font-semibold ${inWatchlist ? 'text-[var(--add-green)]' : 'text-[#888]'}`}
              onClick={() => toggleWatchlist(item)}>

                <div
                className={`w-[30px] h-[30px] flex items-center justify-center bg-[#181818] border rounded-full text-[13px] mx-auto mb-1 transition-all duration-300 ${inWatchlist ? 'border-[var(--add-green)] text-[var(--add-green)]' : 'border-[#222] text-white'}`}>

                  {inWatchlist ?
                <CheckIcon size={13} /> :

                <PlusIcon size={13} />
                }
                </div>
                {inWatchlist ? 'Added' : 'Add List'}
              </div>
              <div
              className={`cursor-pointer text-[8px] font-semibold ${isFavorited ? 'text-[#e91e63]' : 'text-[#888]'}`}
              onClick={() => setIsFavorited(!isFavorited)}>

                <div
                className={`w-[30px] h-[30px] flex items-center justify-center bg-[#181818] border rounded-full text-[13px] mx-auto mb-1 transition-all duration-300 ${isFavorited ? 'border-[#e91e63] text-[#e91e63]' : 'border-[#222] text-white'}`}>

                  <HeartIcon
                  size={13}
                  className={isFavorited ? 'fill-[#e91e63]' : ''} />

                </div>
                {isFavorited ? 'Favorited' : 'Favorite'}
              </div>
              <div
              className="text-[#888] cursor-pointer text-[8px] font-semibold"
              onClick={handleShare}>

                <div className="share-stack">
                  <div className="s-icon tg-c">T</div>
                  <div className="s-icon wa-c">W</div>
                  <div className="s-icon fb-c">F</div>
                </div>
                Share
              </div>
            </div>

            {/* Sub Tabs - Conditionally show Episodes for Series only */}
            <div className="flex gap-4 mx-4 mt-1 border-b border-[#1a1a1a] pb-2 items-center flex-wrap">
              {isSeries &&
            <div
              className={`text-xs font-bold cursor-pointer flex items-center gap-1 ${activeSubTab === 'episodes' ? 'text-[var(--main-blue)]' : 'text-[#666]'}`}
              onClick={() => setActiveSubTab('episodes')}>

                  <TvIcon size={12} /> Episodes
                </div>
            }
              <div
              className={`text-xs font-bold cursor-pointer flex items-center gap-1 ${activeSubTab === 'server' ? 'text-[var(--main-blue)]' : 'text-[#666]'}`}
              onClick={() => setActiveSubTab('server')}>

                <ServerIcon size={12} /> Server{' '}
                <span className="text-[10px] ml-1 text-[var(--main-blue)] font-extrabold">
                  {STREAM_PROVIDERS.length}
                </span>
              </div>
              {!isSeries &&
            <div className="flex items-center gap-1.5 ml-auto">
                  <FilmIcon size={11} className="text-amber-400" />
                  <span className="text-[10px] text-[#666] font-medium">
                    Full Movie
                  </span>
                </div>
            }
              {isSeries &&
            <>
                  <div className="flex-1" />
                  <div
                className="text-[11px] text-[#555] cursor-pointer flex items-center"
                onClick={() => setActiveSheet('episodes')}>

                    All Episodes{' '}
                    <ChevronRightIcon size={12} className="ml-0.5" />
                  </div>
                </>
            }
            </div>

            {/* Sub Tab Content */}
            {activeSubTab === 'episodes' && isSeries &&
          <div className="flex gap-1.5 overflow-x-auto px-4 py-2.5 hide-scrollbar">
                {renderEpisodes()}
              </div>
          }
            {activeSubTab === 'server' &&
          <div className="flex gap-1.5 px-4 py-2.5 overflow-x-auto hide-scrollbar">
                {STREAM_PROVIDERS.map((provider, i) =>
            <button
              key={provider.name}
              onClick={() => handleServerSwitch(i)}
              className={`min-w-[80px] h-8 rounded-md flex items-center justify-center text-[10px] font-bold cursor-pointer transition-all duration-200 ${i === activeServer ? 'bg-[var(--main-blue)] text-black border-none shadow-[0_0_8px_var(--main-blue)]' : 'bg-[#1a1a1a] text-[#888] border border-[#222] hover:border-[#444]'}`}>

                    {provider.name}
                  </button>
            )}
              </div>
          }

            {/* Related Section */}
            <div className="px-4 py-1 mt-1 border-t border-[#1a1a1a]">
              <div className="text-sm font-bold mb-2.5 text-[var(--main-blue)] flex items-center gap-1">
                <FlameIcon size={14} className="fill-[var(--main-blue)]" />{' '}
                Related {isSeries ? 'Series' : 'Movies'}
              </div>
              {relatedLoading ?
            <div className="grid grid-cols-3 gap-2">
                  {Array.from(
                {
                  length: 6
                },
                (_, i) =>
                <div
                  key={i}
                  className="bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#1a1a1a]">

                        <div className="w-full aspect-[2/3] bg-[#1c1e24] animate-pulse" />
                        <div className="p-1.5">
                          <div className="h-2.5 w-3/4 bg-[#1c1e24] animate-pulse rounded mx-auto"></div>
                        </div>
                      </div>

              )}
                </div> :

            <div className="grid grid-cols-3 gap-2">
                  {displayRelated.map((r) =>
              <div
                key={r.id}
                className="bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#1a1a1a] relative block cursor-pointer transition-transform hover:scale-[1.02]"
                onClick={() => onMovieClick(r.id, r.imdbId)}>

                      <span className="absolute top-1 right-1 bg-[var(--main-blue)] text-black text-[6px] font-extrabold px-1 py-0.5 rounded-sm z-[2]">
                        {r.type}
                      </span>
                      <img
                  src={r.poster}
                  alt={r.title}
                  className="w-full aspect-[2/3] object-cover" />

                      <div className="p-1 text-[9px] font-semibold text-center text-[#bbb] whitespace-nowrap overflow-hidden text-ellipsis">
                        {r.title}
                      </div>
                    </div>
              )}
                </div>
            }
            </div>
          </div>
        }

        {/* Comment Tab Content */}
        {activeTab === 'comment' &&
        <div className="p-2.5 px-4 mt-1">
            <h3 className="mb-3 text-[15px] text-white">Comments (17)</h3>
            {[
          {
            init: 'JD',
            name: 'John Doe',
            time: '2 hours ago',
            text: "Amazing episode! Can't wait for the next one."
          },
          {
            init: 'JS',
            name: 'Jane Smith',
            time: '5 hours ago',
            text: 'The cinematography is just breathtaking!'
          },
          {
            init: 'MK',
            name: 'Mike Kim',
            time: '1 day ago',
            text: 'This drama is my favorite of the year.'
          }].
          map((c, i) =>
          <div
            key={i}
            className="bg-[#1a1a1a] rounded-lg p-2.5 mb-2.5 flex gap-2.5">

                <div className="w-[30px] h-[30px] rounded-full bg-[var(--main-blue)] flex items-center justify-center text-black font-bold text-xs shrink-0">
                  {c.init}
                </div>
                <div className="flex-1">
                  <div>
                    <span className="font-semibold text-[11px] text-white">
                      {c.name}
                    </span>
                    <span className="text-[9px] text-[#888] ml-1.5">
                      {c.time}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#ccc] mt-1">{c.text}</div>
                </div>
              </div>
          )}
          </div>
        }
      </div>

      {/* Bottom Sheets */}
      <AnimatePresence>
        {activeSheet &&
        <>
            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="fixed inset-0 bg-black/85 z-[6000]"
            onClick={() => setActiveSheet(null)} />

            <motion.div
            initial={{
              y: '100%'
            }}
            animate={{
              y: 0
            }}
            exit={{
              y: '100%'
            }}
            transition={{
              type: 'tween',
              duration: 0.4
            }}
            className="fixed bottom-0 left-0 w-full bg-[#1a1a1a] rounded-t-[20px] z-[6001] p-5 text-white max-h-[70vh] overflow-y-auto">

              {activeSheet === 'story' &&
            <>
                  <h3 className="mb-3 text-lg font-bold">Story Line</h3>
                  {isLoading ?
              <div className="space-y-2">
                      <div className="h-3 w-full bg-[#1c1e24] animate-pulse rounded"></div>
                      <div className="h-3 w-full bg-[#1c1e24] animate-pulse rounded"></div>
                      <div className="h-3 w-3/4 bg-[#1c1e24] animate-pulse rounded"></div>
                    </div> :

              <p className="text-[#bbb] text-xs leading-relaxed">
                      {item.description || 'No description available.'}
                    </p>
              }
                </>
            }
              {activeSheet === 'episodes' && isSeries &&
            <>
                  <h3 className="mb-3 text-lg font-bold">All Episodes</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {renderEpisodes(true)}
                  </div>
                </>
            }
            </motion.div>
          </>
        }
      </AnimatePresence>
    </div>);

}