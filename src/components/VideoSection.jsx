import { useState, useRef } from "react";
import introVideo from "../assets/video.mp4";
import logo from "../assets/logo.png";

export default function VideoSection() {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(367);

    const formatTime = (seconds) => {
        if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    const togglePlay = () => {
        const el = videoRef.current;
        if (!el) return;
        if (el.paused) {
            el.play();
            setIsPlaying(true);
        } else {
            el.pause();
            setIsPlaying(false);
        }
    };

    const toggleMute = () => {
        const el = videoRef.current;
        if (!el) return;
        el.muted = !el.muted;
        setIsMuted(el.muted);
    };

    const handleTimeUpdate = () => {
        const el = videoRef.current;
        if (!el) return;
        setCurrentTime(el.currentTime);
    };

    const handleLoadedMetadata = () => {
        const el = videoRef.current;
        if (!el || !Number.isFinite(el.duration)) return;
        setDuration(el.duration);
    };

    const handleSeek = (e) => {
        const el = videoRef.current;
        if (!el || !duration) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
        el.currentTime = ratio * duration;
        setCurrentTime(el.currentTime);
    };

    const handleFullscreen = () => {
        const el = videoRef.current;
        if (!el) return;
        if (el.requestFullscreen) {
            el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
            el.webkitRequestFullscreen();
        }
    };

    const progressPercent = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

    return (
        <section
            id="video-preview"
            className="relative mx-auto w-full max-w-[1440px] px-6 pt-12 pb-12 font-sans antialiased md:px-[136px] md:pt-16"
        >
            {/* Narrower-Width, Taller-Height Rounded Blue Glow Above Top of Video */}
            <div
                aria-hidden="true"
                style={{
                    background:
                        "radial-gradient(50% 55% at 50% 50%, rgba(59, 130, 246, 0.56) 0%, rgba(96, 165, 250, 0.46) 52%, rgba(147, 197, 253, 0.24) 78%, transparent 100%)",
                }}
                className="pointer-events-none absolute top-0 left-1/2 z-0 h-52 w-[72%] max-w-[780px] -translate-x-1/2 rounded-[999px] blur-3xl md:top-1 md:h-64"
            />

            {/* Rounded 32px Video Frame */}
            <div className="relative z-10 mx-auto aspect-video max-h-[680px] w-full max-w-[1174px] overflow-hidden rounded-[32px] border border-white/80 bg-[#111827] shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
                <video
                    ref={videoRef}
                    src={introVideo}
                    playsInline
                    preload="metadata"
                    onClick={togglePlay}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={() => setIsPlaying(false)}
                    className="h-full w-full cursor-pointer object-cover"
                />

                {/* Top-Left Brand Badge */}
                <div className="pointer-events-none absolute top-4 left-4 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/35 p-1.5 backdrop-blur-xs md:top-5 md:left-5 md:h-14 md:w-14">
                    <img
                        src={logo}
                        alt="Error Makes Clever"
                        className="h-full w-full object-contain"
                    />
                </div>

                {/* Bottom Controls */}
                <div className="absolute right-0 bottom-0 left-0 z-20 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-6 pb-3 text-white md:px-6 md:pb-4">
                    <div
                        onClick={handleSeek}
                        role="slider"
                        aria-label="Seek video"
                        aria-valuemin={0}
                        aria-valuemax={Math.floor(duration)}
                        aria-valuenow={Math.floor(currentTime)}
                        tabIndex={0}
                        className="mb-2.5 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/30"
                    >
                        <div
                            style={{ width: `${progressPercent}%` }}
                            className="h-full rounded-full bg-[#EF4444] transition-[width] duration-100"
                        />
                    </div>

                    <div className="flex items-center justify-between gap-4 text-[12px] font-medium md:text-[13px]">
                        <div className="flex items-center gap-3">
                            {/* Classic Black Play / Pause Button */}
                            <button
                                type="button"
                                onClick={togglePlay}
                                aria-label={isPlaying ? "Pause video" : "Play video"}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-black shadow-sm transition-transform duration-150 hover:scale-105 active:scale-95"
                            >
                                {isPlaying ? (
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="h-3.5 w-3.5 text-black"
                                        aria-hidden="true"
                                    >
                                        <rect x="6" y="5" width="4" height="14" rx="1" />
                                        <rect x="14" y="5" width="4" height="14" rx="1" />
                                    </svg>
                                ) : (
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="ml-0.5 h-3.5 w-3.5 text-black"
                                        aria-hidden="true"
                                    >
                                        <polygon points="6,4 20,12 6,20" />
                                    </svg>
                                )}
                            </button>

                            <span className="tabular-nums text-white/95">
                                {formatTime(currentTime)} / {formatTime(duration)}
                            </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                            <button
                                type="button"
                                onClick={toggleMute}
                                aria-label={isMuted ? "Unmute video" : "Mute video"}
                                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-white transition-colors hover:bg-white/15"
                            >
                                {isMuted ? (
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    >
                                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                        <line x1="23" y1="9" x2="17" y2="15" />
                                        <line x1="17" y1="9" x2="23" y2="15" />
                                    </svg>
                                ) : (
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    >
                                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                                    </svg>
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={handleFullscreen}
                                aria-label="Fullscreen video"
                                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-white transition-colors hover:bg-white/15"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                >
                                    <polyline points="15 3 21 3 21 9" />
                                    <polyline points="9 21 3 21 3 15" />
                                    <line x1="21" y1="3" x2="14" y2="10" />
                                    <line x1="3" y1="21" x2="10" y2="14" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}