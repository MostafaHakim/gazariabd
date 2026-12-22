import { useEffect, useRef, useState } from "react";

// YouTube IFrame API একবারই লোড হবে
let apiPromise;
function loadYouTubeAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        resolve(window.YT);
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(script);
    });
  }
  return apiPromise;
}

// পুরো লিংক বা শুধু ID, দুটোই চলবে
const getVideoId = (url) =>
  url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/)?.[1] ??
  url;

export default function HeroVideo({ url, poster, onEnd }) {
  const holderRef = useRef(null);
  const onEndRef = useRef(onEnd);
  const [playing, setPlaying] = useState(false);
  onEndRef.current = onEnd;

  useEffect(() => {
    let player;
    let cancelled = false;

    // ভিডিও ৮ সেকেন্ডে চালু না হলে (autoplay ব্লক/ধীর নেট) পরের স্লাইডে যাবে
    const fallback = setTimeout(() => onEndRef.current(), 8000);

    loadYouTubeAPI().then((YT) => {
      if (cancelled) return;
      // YouTube এই div-কে iframe দিয়ে বদলে দেয়, তাই React-এর বাইরে বানানো হচ্ছে
      const target = document.createElement("div");
      holderRef.current.appendChild(target);

      player = new YT.Player(target, {
        videoId: getVideoId(url),
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          playsinline: 1,
          rel: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
        },
        events: {
          onReady: (e) => {
            e.target.mute();
            e.target.playVideo();
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) {
              clearTimeout(fallback);
              setPlaying(true);
            }
            if (e.data === YT.PlayerState.ENDED) {
              setPlaying(false);
              onEndRef.current();
            }
          },
          onError: () => onEndRef.current(),
        },
      });
    });

    return () => {
      cancelled = true;
      clearTimeout(fallback);
      player?.destroy();
    };
  }, [url]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${poster})`, containerType: "size" }}
    >
      {/* bg-cover এর মতো: 16:9 ভিডিও পুরো জায়গা ঢেকে রাখবে */}
      <div
        ref={holderRef}
        aria-hidden="true"
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 [&>iframe]:h-full [&>iframe]:w-full ${
          playing ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: "max(100cqw, 177.78cqh)",
          height: "max(100cqh, 56.25cqw)",
        }}
      />
    </div>
  );
}
