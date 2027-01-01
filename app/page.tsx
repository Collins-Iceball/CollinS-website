import Image from 'next/image';

export default function Home() {
  return (
    <main className="move-page">
      <style>{`
        .move-page{--gold:#f4b942;--ivory:#f2f0e9;min-height:100svh;display:grid;place-items:center;position:relative;overflow:hidden;padding:32px 20px;color:var(--ivory);background:radial-gradient(ellipse at 50% 10%,rgba(244,185,66,.14),transparent 38%),#0b0c0e;font-family:var(--font-display),sans-serif}
        .move-page:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.18;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:52px 52px;mask-image:linear-gradient(#000,transparent 85%)}
        .move-card{position:relative;width:min(100%,740px);padding:clamp(32px,7vw,72px);text-align:center;border:1px solid rgba(244,185,66,.22);border-radius:26px;background:linear-gradient(145deg,rgba(25,28,32,.97),rgba(18,20,23,.96));box-shadow:0 32px 100px #0008,inset 0 1px #ffffff0d,0 0 80px #f4b9420d;backdrop-filter:blur(18px);animation:move-in .75s ease both}
        .move-logo{width:76px;height:76px;object-fit:contain;margin:0 auto 26px;filter:drop-shadow(0 0 24px #f4b94230)}
        .move-kicker{display:inline-flex;align-items:center;gap:10px;color:#ffd76e;font:11px var(--font-mono),monospace;letter-spacing:.16em;text-transform:uppercase}
        .move-dot{width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 14px var(--gold)}
        .move-card h1{margin:22px 0 16px;font-size:clamp(48px,9vw,86px);line-height:.98;letter-spacing:-.075em;font-weight:600}
        .move-card h1 span{color:var(--gold)}
        .move-copy{max-width:510px;margin:0 auto;color:#a8a9a7;font-size:clamp(15px,2vw,18px);line-height:1.75}
        .move-address{display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap;margin:32px auto 22px;padding:15px 18px;max-width:520px;border:1px solid #ffffff1a;border-radius:12px;background:#0004;font:13px var(--font-mono),monospace;overflow-wrap:anywhere}
        .move-address strong{color:var(--gold)}
        .move-button{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:54px;padding:0 25px;border-radius:9px;background:linear-gradient(135deg,#ffd76e,#f4b942);color:#17130b;text-decoration:none;font-weight:700;box-shadow:0 10px 32px #f4b94230;transition:transform .2s ease,box-shadow .2s ease}
        .move-button:hover{transform:translateY(-3px);box-shadow:0 16px 38px #f4b94245}
        .move-button:focus-visible{outline:3px solid var(--ivory);outline-offset:4px}
        .move-note{margin:26px 0 0;color:#777a7d;font:10px var(--font-mono),monospace;letter-spacing:.12em;text-transform:uppercase}
        @keyframes move-in{from{opacity:0;transform:translateY(18px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
        @media(max-width:520px){.move-card{border-radius:20px}.move-address{font-size:11px}}
        @media(prefers-reduced-motion:reduce){.move-card{animation:none}.move-button{transition:none}}
      `}</style>
      <section className="move-card" aria-labelledby="move-heading">
        <Image className="move-logo" src="/Logo.png" alt="CollinS logo" width={76} height={76} priority />
        <div className="move-kicker"><span className="move-dot" /> Official website update</div>
        <h1 id="move-heading">We’ve <span>moved.</span></h1>
        <p className="move-copy">CollinS has a new home. Our official website has moved to a new address, bringing you the same project with a fresh experience. Update your bookmarks so you can find us again.</p>
        <div className="move-address"><strong>NEW ADDRESS</strong> collins-os.pages.dev</div>
        <a className="move-button" href="https://collins-os.pages.dev" rel="noopener noreferrer">Visit the new CollinS website <span aria-hidden="true">↗</span></a>
        <p className="move-note">Please update your bookmarks · CollinS</p>
      </section>
    </main>
  );
}
