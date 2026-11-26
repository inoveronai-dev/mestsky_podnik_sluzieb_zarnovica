import type { HostedFile } from "@/lib/files";
import { IconDownload } from "./Icons";

export function FileTable({ files, caption }: { files: HostedFile[]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-paper text-xs uppercase tracking-wide text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Názov</th>
            <th scope="col" className="px-4 py-3 font-semibold">Formát</th>
            <th scope="col" className="px-4 py-3 font-semibold">Veľkosť</th>
            <th scope="col" className="px-4 py-3 font-semibold">Dátum</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file) => (
            <tr key={file.href} className="border-t border-line">
              <td className="px-4 py-3">
                <a
                  href={file.href}
                  className="inline-flex items-start gap-2 font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-brand"
                  {...(file.hosted === "official"
                    ? { target: "_blank", rel: "noreferrer" }
                    : { download: true })}
                >
                  <IconDownload className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {file.name}
                </a>
                {file.hosted === "official" ? (
                  <span className="mt-1 block text-xs text-muted">Súbor na mspszc.sk</span>
                ) : null}
              </td>
              <td className="px-4 py-3 text-muted">{file.format}</td>
              <td className="px-4 py-3 text-muted">{file.size}</td>
              <td className="px-4 py-3 text-muted">{file.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
