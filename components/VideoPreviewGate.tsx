'use client';

import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';

type VideoPreviewGateProps = {
  src: string;
  title: string;
  previewSec?: number;
  comments?: {
    id: string;
    author: string;
    timeSec: number;
    text: string;
  }[];
};

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function VideoPreviewGate({ src, title, previewSec = 15, comments = [] }: VideoPreviewGateProps) {
  const [locked, setLocked] = useState(false);
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);
  const [graceUntilSec, setGraceUntilSec] = useState(previewSec);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const previewLabel = useMemo(() => formatTime(previewSec), [previewSec]);

  return (
    <div className="grid lg:grid-cols-[1.45fr_0.9fr] gap-6 items-start">
      <div className="card p-2 relative overflow-hidden">
        <video
          ref={videoRef}
          src={src}
          controls
          className="w-full rounded-xl aspect-video"
          onTimeUpdate={(e) => {
            const current = Math.floor(e.currentTarget.currentTime);
            if (!locked && current >= previewSec && current >= graceUntilSec) {
              e.currentTarget.pause();
              setLocked(true);
            }
          }}
        />

        {locked ? (
          <div className="absolute inset-2 rounded-xl bg-black/70 backdrop-blur-sm flex items-center justify-center p-5 text-center">
            <div>
              <p className="pill mx-auto w-fit">Preview {previewLabel}</p>
              <h3 className="font-serif text-2xl mt-4 text-white">Continuă lecția premium</h3>
              <p className="mt-2 text-[#f2e7d8] max-w-md">
                Conținutul complet pentru „{title}” este disponibil în abonamentele Entry și Pro.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link href="/abonamente" className="btn-primary">Abonează-te pentru acces</Link>
                <button
                  className="btn-secondary"
                  onClick={() => {
                    if (!videoRef.current) return;
                    videoRef.current.currentTime = 0;
                    setGraceUntilSec(previewSec);
                    setLocked(false);
                  }}
                >
                  Reia preview
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <aside className="card p-5">
        <h2 className="font-serif text-2xl">Comentarii pe timeline</h2>
        <p className="text-muted mt-2 text-sm">Click pe timestamp ca să sari direct la secțiunea respectivă.</p>
        <ul className="mt-5 space-y-3 max-h-[360px] overflow-y-auto pr-2">
          {comments.map((comment) => (
            <li key={comment.id}>
              <button
                className={`w-full text-left rounded-xl border border-subtle p-3 transition ${activeCommentId === comment.id ? 'bg-card shadow-sm' : ''}`}
                onClick={() => {
                  if (!videoRef.current) return;
                  videoRef.current.currentTime = comment.timeSec;
                  videoRef.current.play().catch(() => undefined);
                  setActiveCommentId(comment.id);
                  if (comment.timeSec >= previewSec) {
                    setGraceUntilSec(comment.timeSec + 5);
                    setLocked(false);
                  }
                }}
              >
                <p className="text-sm font-semibold">{comment.author} · <span className="text-muted">{formatTime(comment.timeSec)}</span></p>
                <p className="text-muted mt-1">{comment.text}</p>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
