"use client";
import { useState } from "react";
import { ArrowDownToLine } from "lucide-react";
import type { AppFile } from "@/lib/types";
import { fileLabel } from "@/lib/format";

export function Download({ files, facts, hasSteps }: { files: AppFile[]; facts: string; hasSteps: boolean }) {
  const [started, setStarted] = useState("");
  return (
    <div className="get">
      <div className="dls">
        {files.map((f, i) => {
          const label = fileLabel(f, files);
          return (
            <a key={f.url} className={`btn big${i ? " plain" : ""}`} href={f.url} onClick={() => setStarted(f.name)}>
              <ArrowDownToLine size={19} strokeWidth={2.2} aria-hidden />
              {label ? `Download for ${label}` : files.length > 1 ? f.name : "Download"}
            </a>
          );
        })}
      </div>
      {facts && <p className="facts">{facts}</p>}
      <p className="started" role="status">
        {started && <>{started} is downloading. {hasSteps && <a href="#install">See how to install it</a>}</>}
      </p>
    </div>
  );
}
