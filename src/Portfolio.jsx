import React, { useRef } from 'react'

// Add / edit your projects here:
const videos = [
  { title: "Vimeo – Project 1", type: "vimeo", url: "https://vimeo.com/1050285519" },
  { title: "Vimeo – Project 2", type: "vimeo", url: "https://vimeo.com/930321475" },
  { title: "Vimeo – Project 3", type: "vimeo", url: "https://vimeo.com/911959716" },
  { title: "Vimeo – Project 4", type: "vimeo", url: "https://vimeo.com/923046251" },
  { title: "Vimeo – Project 5", type: "vimeo", url: "https://vimeo.com/914901483" },
  { title: "Vimeo – Project 6", type: "vimeo", url: "https://vimeo.com/901849645" },
  // Example for MP4 hosted on your server (uncomment and point to your file)
  // { title: "Stop Motion – Clay Creature", type: "mp4", src: "/videos/creature.mp4" },
];

function VimeoCard({ title, url }) {
  const iframeRef = useRef(null);
  const base = url.replace('vimeo.com/', 'player.vimeo.com/video/');
  const src = `${base}?muted=1&autoplay=0&loop=1&background=1&title=0&byline=0&portrait=0&controls=0`;

  let hoverTimer;

  const post = (data) => {
    const el = iframeRef.current;
    if (!el) return;
    el.contentWindow?.postMessage(JSON.stringify(data), '*');
  };

  const onEnter = () => {
    post({ method: 'play' });
    hoverTimer = window.setTimeout(() => {
      post({ method: 'pause' });
    }, 3000);
  };

  const onLeave = () => {
    window.clearTimeout(hoverTimer);
    post({ method: 'pause' });
    post({ method: 'setCurrentTime', value: 0 });
  };

  return (
    <div className="card">
      <div className="aspect-video w-full" onMouseEnter={onEnter} onMouseLeave={onLeave}>
        <iframe
          ref={iframeRef}
          src={src}
          className="w-full h-full"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title={title}
        />
      </div>
      <div className="card-body">
        <h2 className="font-semibold text-lg">{title}</h2>
      </div>
    </div>
  );
}

function Mp4Card({ title, src }) {
  const videoRef = useRef(null);
  let hoverTimer;

  const onEnter = () => {
    const v = videoRef.current; if (!v) return;
    v.play();
    hoverTimer = window.setTimeout(() => { v.pause(); }, 3000);
  };

  const onLeave = () => {
    window.clearTimeout(hoverTimer);
    const v = videoRef.current; if (!v) return;
    v.pause(); v.currentTime = 0;
  };

  return (
    <div className="card">
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-cover aspect-video"
        muted
        playsInline
        loop
        preload="metadata"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      />
      <div className="card-body">
        <h2 className="font-semibold text-lg">{title}</h2>
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-white text-black p-6 sm:p-10">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight">סתיו פרידמן</h1>
        <p className="text-base sm:text-lg mt-2 text-neutral-700">
          סטודנטית לאנימציה בבצלאל, מתמחה בסטופ מושן במגוון חומרים וטכניקות.
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((v, i) => (
          v.type === 'vimeo' ? (
            <VimeoCard key={i} title={v.title} url={v.url} />
          ) : (
            <Mp4Card key={i} title={v.title} src={v.src} />
          )
        ))}
      </section>

      <footer className="text-center text-sm text-neutral-500 mt-16">
        © {new Date().getFullYear()} Stav Friedman
      </footer>
    </div>
  );
}
