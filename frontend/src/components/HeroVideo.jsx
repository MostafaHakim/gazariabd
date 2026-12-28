// import { useEffect, useRef, useState } from "react";

// // YouTube IFrame API একবারই লোড হবে
// let apiPromise;
// function loadYouTubeAPI() {
//   if (window.YT?.Player) return Promise.resolve(window.YT);
//   if (!apiPromise) {
//     apiPromise = new Promise((resolve) => {
//       const previous = window.onYouTubeIframeAPIReady;
//       window.onYouTubeIframeAPIReady = () => {
//         previous?.();
//         resolve(window.YT);
//       };
//       const script = document.createElement("script");
//       script.src = "https://www.youtube.com/iframe_api";
//       document.head.appendChild(script);
//     });
//   }
//   return apiPromise;
// }

// // পুরো লিংক বা শুধু ID, দুটোই চলবে
// const getVideoId = (url) =>
//   url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/)?.[1] ??
//   url;

// export default function HeroVideo({ url, poster, onEnd }) {
//   const holderRef = useRef(null);
//   const onEndRef = useRef(onEnd);
//   const [playing, setPlaying] = useState(false);
//   onEndRef.current = onEnd;

//   useEffect(() => {
//     let player;
//     let cancelled = false;

//     // ভিডিও ৮ সেকেন্ডে চালু না হলে (autoplay ব্লক/ধীর নেট) পরের স্লাইডে যাবে
//     const fallback = setTimeout(() => onEndRef.current(), 8000);

//     loadYouTubeAPI().then((YT) => {
//       if (cancelled) return;
//       // YouTube এই div-কে iframe দিয়ে বদলে দেয়, তাই React-এর বাইরে বানানো হচ্ছে
//       const target = document.createElement("div");
//       holderRef.current.appendChild(target);

//       player = new YT.Player(target, {
//         videoId: getVideoId(url),
//         width: "100%",
//         height: "100%",
//         playerVars: {
//           autoplay: 1,
//           mute: 1,
//           controls: 0,
//           playsinline: 1,
//           rel: 0,
//           disablekb: 1,
//           fs: 0,
//           iv_load_policy: 3,
//         },
//         events: {
//           onReady: (e) => {
//             e.target.mute();
//             e.target.playVideo();
//           },
//           onStateChange: (e) => {
//             if (e.data === YT.PlayerState.PLAYING) {
//               clearTimeout(fallback);
//               setPlaying(true);
//             }
//             if (e.data === YT.PlayerState.ENDED) {
//               setPlaying(false);
//               onEndRef.current();
//             }
//           },
//           onError: () => onEndRef.current(),
//         },
//       });
//     });

//     return () => {
//       cancelled = true;
//       clearTimeout(fallback);
//       player?.destroy();
//     };
//   }, [url]);

//   return (
//     <div
//       className="pointer-events-none absolute inset-0 overflow-hidden bg-cover bg-center"
//       style={{ backgroundImage: `url(${poster})`, containerType: "size" }}
//     >
//       {/* bg-cover এর মতো: 16:9 ভিডিও পুরো জায়গা ঢেকে রাখবে */}
//       <div
//         ref={holderRef}
//         aria-hidden="true"
//         className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 [&>iframe]:h-full [&>iframe]:w-full ${
//           playing ? "opacity-100" : "opacity-0"
//         }`}
//         style={{
//           width: "max(100cqw, 177.78cqh)",
//           height: "max(100cqh, 56.25cqw)",
//         }}
//       />
//     </div>
//   );
// }

// import { useEffect, useRef, useState } from "react";

// // YouTube API একবারই লোড হবে
// let apiPromise;
// const loadYouTube = () => {
//   if (window.YT?.Player) return Promise.resolve(window.YT);
//   apiPromise ??= new Promise((resolve) => {
//     const previous = window.onYouTubeIframeAPIReady;
//     window.onYouTubeIframeAPIReady = () => {
//       previous?.();
//       resolve(window.YT);
//     };
//     if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
//       const script = document.createElement("script");
//       script.src = "https://www.youtube.com/iframe_api";
//       document.body.appendChild(script);
//     }
//   });
//   return apiPromise;
// };

// const getId = (url) =>
//   url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1];

// const HeroVideo = ({ url, onEnd }) => {
//   const boxRef = useRef(null);
//   const onEndRef = useRef(onEnd);
//   const [playing, setPlaying] = useState(false);

//   useEffect(() => {
//     onEndRef.current = onEnd;
//   }, [onEnd]);

//   useEffect(() => {
//     let player;
//     let cancelled = false;

//     loadYouTube().then((YT) => {
//       if (cancelled || !boxRef.current) return;

//       const target = document.createElement("div");
//       boxRef.current.appendChild(target);

//       player = new YT.Player(target, {
//         width: "100%",
//         height: "100%",
//         videoId: getId(url),
//         playerVars: {
//           autoplay: 1,
//           mute: 1,
//           controls: 0,
//           playsinline: 1,
//           rel: 0,
//           disablekb: 1,
//         },
//         events: {
//           onReady: (e) => {
//             // iframe কে পুরো বক্স জুড়ে বসানো
//             Object.assign(e.target.getIframe().style, {
//               position: "absolute",
//               inset: "0",
//               width: "100%",
//               height: "100%",
//               maxWidth: "none",
//             });
//             e.target.unloadModule?.("captions"); // সাবটাইটেল বন্ধ
//             e.target.mute();
//             e.target.playVideo();
//           },
//           onStateChange: (e) => {
//             if (e.data === YT.PlayerState.PLAYING) setPlaying(true);
//             if (e.data === YT.PlayerState.ENDED) onEndRef.current?.();
//           },
//         },
//       });
//     });

//     return () => {
//       cancelled = true;
//       player?.destroy();
//       boxRef.current?.replaceChildren();
//     };
//   }, [url]);

//   return (
//     // ভিডিও চালু না হওয়া পর্যন্ত পেছনের ছবি দেখা যাবে
//     <div
//       className="pointer-events-none absolute inset-0 overflow-hidden"
//       style={{ containerType: "size" }}
//     >
//       {/* 16:9 ঠিক রেখে পুরো সেকশন ঢেকে রাখে */}
//       <div
//         ref={boxRef}
//         className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 ${
//           playing ? "opacity-100" : "opacity-0"
//         }`}
//         style={{
//           width: "max(100cqw, 177.78cqh)",
//           height: "max(100cqh, 56.25cqw)",
//         }}
//       />
//     </div>
//   );
// };

// export default HeroVideo;

const HeroVideo = ({ url, poster, onEnd }) => (
  <video
    src={url}
    poster={poster}
    autoPlay
    muted
    playsInline
    preload="auto"
    onEnded={onEnd}
    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
  />
);

export default HeroVideo;
