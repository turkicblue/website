"use client";

import { useState } from "react";

/**
 * The interactive scene. It loads three.js and a few MB of pictures, so it starts only when the
 * visitor asks: until then the page shows a poster, and the page itself stays fast. The scene is a
 * separate static page, shown in a frame so that its keys and sound stay its own.
 */
export function ExperienceFrame({
  src,
  poster,
  posterAlt,
  title,
  start,
  note,
  fullscreen,
}: {
  src: string;
  poster: string;
  posterAlt: string;
  title: string;
  start: string;
  note: string;
  fullscreen: string;
}) {
  const [on, setOn] = useState(false);
  return (
    <div>
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md border border-[#173342] bg-night sm:aspect-video">
        {on ? (
          <iframe
            src={src}
            title={title}
            className="absolute inset-0 size-full border-0"
            allow="autoplay; fullscreen"
            allowFullScreen
            onLoad={(event) => event.currentTarget.focus()}
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 block size-full cursor-pointer" aria-label={start}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt={posterAlt} width={1600} height={900} className="size-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
            <span className="absolute inset-0 grid place-items-center bg-night/35">
              <span className="inline-flex min-h-[52px] items-center gap-3 rounded bg-white px-7 text-base font-medium text-ink">
                <svg viewBox="0 0 20 20" className="size-4 fill-current" aria-hidden="true"><path d="M5 3.5v13l11-6.5z" /></svg>
                {start}
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-mist">
        <span>{note}</span>
        <a href={src} target="_blank" rel="noopener" className="text-turquoise no-underline hover:underline">
          {fullscreen}
        </a>
      </div>
    </div>
  );
}
