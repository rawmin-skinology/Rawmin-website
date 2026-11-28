"use client";
import { useState } from "react";
type P = { f: string; alt: string; ratio?: string; par?: boolean; contain?: boolean; hideIfMissing?: boolean };
/** Image slot. Missing or empty file shows a plain "Image to be added" box, or nothing if hideIfMissing. */
export default function Slot({ f, alt, ratio = "aspect-[4/3]", par, contain, hideIfMissing }: P) {
  const [ok, setOk] = useState(!!f);
  if (!ok && hideIfMissing) return null;
  return (
    <div className={`relative overflow-hidden rounded bg-mist ${ratio}`}>
      {ok ? /* eslint-disable-next-line @next/next/no-img-element */
        <img src={`/images/${f}`} alt={alt} loading="lazy" onError={() => setOk(false)} data-par={par ? "1" : undefined}
          className={`h-full w-full ${contain ? "object-contain p-3" : "object-cover"} ${par ? "scale-[1.12]" : ""}`} />
        : <span className="absolute inset-0 grid place-items-center p-3 text-center text-xs opacity-60">Image to be added</span>}
    </div>
  );
}
