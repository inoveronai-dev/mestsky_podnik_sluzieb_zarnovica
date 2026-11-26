import { Download } from "lucide-react";
import { fileLabel } from "@/lib/documents";
import { formatFileDate } from "@/lib/format";
import type { HostedFile } from "@/lib/files";

export function FileCards({ files }: { files: readonly HostedFile[] }) {
  if (files.length === 0) return null;
  return (
    <ul className="grid gap-3">
      {files.map((file) => (
        <li key={file.href}>
          <a
            href={file.href}
            className="group flex min-h-14 items-center gap-4 rounded-2xl bg-white px-4 py-3 ring-1 ring-line hover:ring-2 hover:ring-asphalt"
            {...(file.hosted === "official" ? { target: "_blank", rel: "noreferrer" } : { download: true })}
          >
            <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-asphalt text-xs font-bold tracking-wide text-gold">
              {file.format}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold leading-snug">{fileLabel(file)}</span>
              <span className="mt-1 block text-sm text-muted">
                {file.size}, {formatFileDate(file.date)}
              </span>
            </span>
            <Download aria-hidden className="h-5 w-5 shrink-0 text-brand transition-transform group-hover:translate-y-0.5" strokeWidth={2} />
            <span className="sr-only">{file.hosted === "local" ? "Stiahnuť" : "Otvoriť súbor"}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
