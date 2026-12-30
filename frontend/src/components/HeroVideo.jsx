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
