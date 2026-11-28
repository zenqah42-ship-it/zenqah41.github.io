import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Scissors, MapPin, Clock, Instagram, Sparkles, Droplets, Crop, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-barber.jpg.asset.json";
import sign from "@/assets/sign.png.asset.json";
import services from "@/assets/services.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ace of Fades Barbershop | Kitchener" },
      { name: "description", content: "Precision fades, beard work and line ups at 116 St Clair Ave, Kitchener. Look good, feel good." },
      { property: "og:title", content: "Ace of Fades Barbershop | Kitchener" },
      { property: "og:description", content: "Precision fades, beard work and line ups in Kitchener." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES = [
  { icon: Scissors, name: "Haircuts", text: "Skin fades, tapers and textured crops cut with precision." },
  { icon: Sparkles, name: "Beard", text: "Sculpted shape-ups and hot-towel finishes." },
  { icon: Crop, name: "Line Ups", text: "Razor-sharp edges that keep your cut looking fresh." },
  { icon: Droplets, name: "Shampoo", text: "Wash and style to complete the experience." },
];

const MAP_URL = "https://maps.google.com/?q=116+St+Clair+Ave+Kitchener";

function Logo({ size = 48 }: { size?: number }) {
  const w = (size * 680) / 232;
  return (
    <div className="relative overflow-hidden rounded-full shadow-neon" style={{ width: size, height: size }}>
      <img src={sign.url} alt="Ace of Fades logo" className="absolute max-w-none" style={{ width: w, left: -(size * 40) / 232, top: -(size * 38) / 232 }} />
    </div>
  );
}

function Index() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="overflow-x-hidden bg-background">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <a href="#top" className="flex items-center gap-3">
            <Logo size={44} />
            <span className="font-display text-2xl uppercase leading-none tracking-wide text-chrome">Ace of Fades</span>
          </a>
          <div className="hidden items-center gap-9 text-xs uppercase tracking-[0.25em] text-muted-foreground md:flex">
            {[["Services", "#services"], ["The Shop", "#shop"], ["Visit", "#visit"]].map(([label, href]) => (
              <a key={href} href={href} className="relative py-1 transition-colors hover:text-primary-glow">
                {label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-neon transition-all duration-300 hover:w-full" />
              </a>
            ))}
          </div>
          <a href="#visit" className="bg-neon px-5 py-2 font-display text-lg uppercase tracking-wider text-primary-foreground shadow-neon transition-transform hover:scale-105">Book Now</a>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-20">
        <img src={heroBg.url} alt="Barber giving a client a skin fade at Ace of Fades" className="absolute inset-0 h-full w-full object-cover object-right" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/50" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
          <div className="max-w-3xl">
            <div className="animate-rise mb-8 w-fit"><Logo size={84} /></div>
            <p className="animate-rise mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.6em] text-muted-foreground" style={{ animationDelay: ".15s" }}>
              <span className="h-px w-10 bg-neon" /> Kitchener · Barbershop
            </p>
            <h1 className="animate-rise font-display text-7xl uppercase leading-[0.85] text-chrome sm:text-9xl md:text-[8rem]" style={{ animationDelay: ".3s" }}>Ace of Fades</h1>
            <p className="animate-rise animate-flicker -mt-2 font-script text-5xl text-neon sm:text-7xl" style={{ animationDelay: ".45s" }}>Look good, feel good</p>
            <div className="animate-rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: ".6s" }}>
              <a href="#visit" className="bg-neon px-8 py-3 font-display text-xl uppercase tracking-wider text-primary-foreground shadow-neon transition-transform hover:scale-105">Book your cut</a>
              <a href="#services" className="border border-accent/40 px-8 py-3 font-display text-xl uppercase tracking-wider text-accent transition-colors hover:border-primary-glow hover:text-primary-glow">Our services</a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-6 z-10 hidden items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-muted-foreground md:flex">
          <span className="h-10 w-px animate-pulse bg-gradient-to-b from-primary-glow to-transparent" /> Scroll
        </div>
        <div className="absolute bottom-0 inset-x-0 neon-line" />
      </section>

      {/* Marquee */}
      <div className="mask-edges overflow-hidden border-b border-border bg-card py-5">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-display text-4xl uppercase">
          {Array.from({ length: 2 }).flatMap((_, i) =>
            ["Skin Fades", "♠", "Tapers", "♠", "Beard Sculpting", "♠", "Line Ups", "♠", "Hot Towel", "♠"].map((t, j) => (
              <span key={`${i}-${j}`} className={t === "♠" ? "text-primary-glow" : "text-chrome"}>{t}</span>
            )),
          )}
        </div>
      </div>

      {/* Services */}
      <section id="services" className="relative mx-auto max-w-7xl px-6 py-24">
        <div className="pointer-events-none absolute -left-52 top-10 h-[26rem] w-[26rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="reveal mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.5em] text-primary-glow">What we do</p>
            <h2 className="font-display text-6xl uppercase leading-none text-chrome md:text-8xl">Services</h2>
          </div>
          <p className="max-w-md text-muted-foreground">Every cut is detailed, every fade is seamless. Walk out sharper than you walked in.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <div key={s.name} className="reveal group relative overflow-hidden rounded-lg border border-border bg-card/50 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-primary/50 hover:bg-card hover:shadow-neon" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100" />
              <span className="text-outline font-display text-5xl leading-none">0{i + 1}</span>
              <div className="mb-6 mt-8 flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 transition-colors duration-500 group-hover:border-primary-glow/60 group-hover:bg-primary/20">
                <s.icon className="h-6 w-6 text-primary-glow transition-transform duration-500 group-hover:scale-110" strokeWidth={1.4} />
              </div>
              <h3 className="mb-3 font-display text-3xl uppercase text-foreground">{s.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Showcase */}
      <section id="shop" className="relative border-y border-border bg-card py-24">
        <div className="pointer-events-none absolute right-0 top-1/3 h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div className="reveal">
            <p className="mb-3 text-xs uppercase tracking-[0.5em] text-primary-glow">The craft</p>
            <h2 className="font-display text-6xl uppercase leading-[0.9] text-chrome md:text-7xl">Fades dealt<br />like an ace</h2>
            <div className="my-8 w-24 neon-line" />
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              From the cleanest skin fade to perfectly textured curls on top, our barbers treat every cut like the winning hand. Modern style, old-school attention to detail.
            </p>
            <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[["Fades", "Precision"], ["Beards", "Sculpted"], ["Vibes", "Premium"]].map(([a, b]) => (
                <div key={a}>
                  <div className="font-display text-3xl uppercase text-neon">{a}</div>
                  <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{b}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal relative">
            <div className="absolute -inset-6 bg-neon opacity-25 blur-3xl" />
            <div className="relative aspect-[1.5] overflow-hidden rounded-lg border border-primary/40 shadow-neon">
              <img src={services.url} alt="Ace of Fades fade haircuts" className="absolute left-[-1%] top-[-3%] w-[106%] max-w-none" />
            </div>
            <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
              <span>Signature work</span>
              <span className="text-primary-glow">Ace of Fades</span>
            </div>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="relative mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-6 bg-primary opacity-20 blur-3xl" />
            <img src={sign.url} alt="Ace of Fades — 116 St Clair Ave, Kitchener" className="relative w-full rounded-lg border border-border" />
          </div>
          <div className="reveal flex flex-col justify-center">
            <p className="mb-3 text-xs uppercase tracking-[0.5em] text-primary-glow">Pull up a chair</p>
            <h2 className="mb-10 font-display text-6xl uppercase leading-none text-chrome md:text-8xl">Visit us</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-card/50 p-6">
                <MapPin className="mb-4 h-6 w-6 text-primary-glow" />
                <div className="font-display text-2xl uppercase">116 St Clair Ave</div>
                <div className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">Kitchener, Ontario</div>
              </div>
              <div className="rounded-lg border border-border bg-card/50 p-6">
                <Clock className="mb-4 h-6 w-6 text-primary-glow" />
                <div className="font-display text-2xl uppercase">Opening soon</div>
                <div className="mt-1 text-sm text-muted-foreground">Follow us for launch day and hours.</div>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={MAP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-neon px-8 py-3 font-display text-xl uppercase tracking-wider text-primary-foreground shadow-neon transition-transform hover:scale-105">Get directions <ArrowRight className="h-4 w-4" /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-accent/40 px-8 py-3 font-display text-xl uppercase tracking-wider text-accent transition-colors hover:border-primary-glow hover:text-primary-glow"><Instagram className="h-5 w-5" /> Instagram</a>
            </div>
          </div>
        </div>
        <div className="reveal mt-16 overflow-hidden rounded-lg border border-border">
          <iframe
            title="Map of 116 St Clair Ave, Kitchener"
            src="https://www.google.com/maps?q=116+St+Clair+Ave+Kitchener&output=embed"
            className="map-dark h-[20rem] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <footer className="relative border-t border-border py-12">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-glow to-transparent" />
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 md:flex-row">
          <div className="flex items-center gap-3"><Logo size={36} /><span className="font-display text-xl uppercase text-chrome">Ace of Fades Barbershop</span></div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">© {new Date().getFullYear()} · Look good · Feel good</p>
        </div>
      </footer>
    </main>
  );
}
