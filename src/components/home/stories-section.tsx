"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { SafeImg } from "@/components/shared/safe-image";

type Frame = {
  image: string;
  quote: string;
  place: string;
};

type Story = {
  id: string;
  name: string;
  avatar: string;
  frames: Frame[];
};

const DURATION = 5500;

const STORIES: Story[] = [
  {
    id: "camille",
    name: "Camille R.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    frames: [
      {
        image:
          "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80",
        quote:
          "Prise en charge impeccable dès l'aéroport. Tout était anticipé.",
        place: "Diamniadio → Dakar",
      },
      {
        image:
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
        quote: "Villa, chauffeur, dîner — une arrivée sans un détail à gérer.",
        place: "Dakar",
      },
    ],
  },
  {
    id: "awa",
    name: "Awa & Moussa",
    avatar:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=200&q=80",
    frames: [
      {
        image:
          "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
        quote:
          "ELA a orchestré notre mariage privé avec une élégance rare.",
        place: "Dakar",
      },
      {
        image:
          "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80",
        quote: "Discrétion et excellence, du premier brief au dernier toast.",
        place: "Corniche, Dakar",
      },
    ],
  },
  {
    id: "james",
    name: "James L.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    frames: [
      {
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
        quote:
          "Niveau conciergerie internationale, avec une vraie connaissance du terrain.",
        place: "Londres → Saly",
      },
    ],
  },
  {
    id: "aminata",
    name: "Aminata D.",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80",
    frames: [
      {
        image:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80",
        quote: "SUV et chauffeur à l'heure, même un dimanche soir à Diamniadio.",
        place: "Diamniadio",
      },
      {
        image:
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
        quote: "Le week-end à Somone était déjà prêt quand nous sommes montés.",
        place: "Somone",
      },
    ],
  },
  {
    id: "marc",
    name: "Marc & Léa",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&q=80",
    frames: [
      {
        image:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
        quote: "Cap Skirring, villa face à l'océan, rien à organiser nous-mêmes.",
        place: "Cap Skirring",
      },
    ],
  },
];

export function StoriesSection() {
  const [active, setActive] = useState<number | null>(null);
  const [frame, setFrame] = useState(0);
  const [seen, setSeen] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const paused = useRef(false);

  const story = active == null ? null : STORIES[active];
  const current = story?.frames[frame];

  function open(index: number) {
    setActive(index);
    setFrame(0);
    setProgress(0);
  }

  function close() {
    if (active != null) {
      const id = STORIES[active]?.id;
      if (id) setSeen((prev) => (prev.includes(id) ? prev : [...prev, id]));
    }
    setActive(null);
    setFrame(0);
    setProgress(0);
  }

  function go(step: number) {
    if (active == null) return;
    const storyFrames = STORIES[active].frames;
    const nextFrame = frame + step;
    if (nextFrame >= 0 && nextFrame < storyFrames.length) {
      setFrame(nextFrame);
      setProgress(0);
      return;
    }
    const nextStory = active + step;
    if (nextStory >= 0 && nextStory < STORIES.length) {
      setSeen((prev) =>
        prev.includes(STORIES[active].id) ? prev : [...prev, STORIES[active].id]
      );
      setActive(nextStory);
      setFrame(step > 0 ? 0 : STORIES[nextStory].frames.length - 1);
      setProgress(0);
      return;
    }
    close();
  }

  useEffect(() => {
    if (active == null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, frame]);

  useEffect(() => {
    if (active == null) return;
    let elapsed = 0;
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const delta = now - last;
      last = now;
      if (!paused.current) elapsed += Math.min(delta, 80);
      const value = Math.min(1, elapsed / DURATION);
      setProgress(value);
      if (value >= 1) {
        go(1);
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, frame]);

  return (
    <section className="bg-white pb-2 pt-10 sm:pt-12">
      <div className="container-ela">
        <h2 className="text-2xl font-semibold text-[var(--ela-black)] sm:text-3xl">
          Stories
        </h2>
        <p className="mt-2 text-[var(--ela-muted)]">
          Les retours de nos clients, en images.
        </p>
        <div className="mt-6 flex gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STORIES.map((item, index) => {
            const watched = seen.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => open(index)}
                className="flex w-[76px] shrink-0 flex-col items-center gap-2"
              >
                <span
                  className={
                    watched
                      ? "rounded-full bg-[var(--ela-border)] p-[2px]"
                      : "rounded-full bg-[linear-gradient(135deg,#c6a56a,#f3e6cf,#8c7344)] p-[2px]"
                  }
                >
                  <span className="block rounded-full bg-white p-[2px]">
                    <SafeImg
                      src={item.avatar}
                      alt=""
                      className="h-16 w-16 rounded-full object-cover"
                    />
                  </span>
                </span>
                <span className="w-full truncate text-center text-xs text-[var(--ela-black)]">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {story && current ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Story de ${story.name}`}
        >
          <button
            type="button"
            aria-label="Fermer"
            onClick={close}
            className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white sm:right-8 sm:top-8"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative h-full w-full max-w-[420px] overflow-hidden bg-black sm:h-[min(860px,92vh)] sm:rounded-2xl">
            <SafeImg
              src={current.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />

            <div className="absolute inset-x-3 top-3 z-10 flex gap-1">
              {story.frames.map((item, index) => (
                <span
                  key={item.quote}
                  className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/35"
                >
                  <span
                    className="block h-full bg-white"
                    style={{
                      width:
                        index < frame
                          ? "100%"
                          : index === frame
                            ? `${progress * 100}%`
                            : "0%",
                    }}
                  />
                </span>
              ))}
            </div>

            <div className="absolute inset-x-4 top-7 z-10 flex items-center gap-3 text-white">
              <SafeImg
                src={story.avatar}
                alt=""
                className="h-9 w-9 rounded-full object-cover ring-2 ring-white/80"
              />
              <div>
                <p className="text-sm font-semibold">{story.name}</p>
                <p className="text-xs text-white/75">{current.place}</p>
              </div>
            </div>

            <p className="absolute inset-x-5 bottom-8 z-10 font-serif text-2xl leading-snug text-white">
              “{current.quote}”
            </p>

            <button
              type="button"
              aria-label="Story précédente"
              className="absolute inset-y-0 left-0 z-10 w-1/3"
              onPointerDown={() => {
                paused.current = true;
              }}
              onPointerUp={() => {
                paused.current = false;
                go(-1);
              }}
              onPointerLeave={() => {
                paused.current = false;
              }}
            />
            <button
              type="button"
              aria-label="Story suivante"
              className="absolute inset-y-0 right-0 z-10 w-2/3"
              onPointerDown={() => {
                paused.current = true;
              }}
              onPointerUp={() => {
                paused.current = false;
                go(1);
              }}
              onPointerCancel={() => {
                paused.current = false;
              }}
              onPointerLeave={() => {
                paused.current = false;
              }}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
