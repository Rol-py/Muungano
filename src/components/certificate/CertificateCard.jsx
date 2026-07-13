import { FiPrinter, FiDownload } from 'react-icons/fi';
import { siteConfig } from '../../config/site.config.js';

function generateCertificateNumber(name, dateIso) {
  const seed = `${name}-${dateIso}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return `MUAI-${Math.abs(hash).toString(36).toUpperCase().slice(0, 8)}`;
}

export default function CertificateCard({ studentName, courseName, completionDate }) {
  const dateLabel = new Date(completionDate).toLocaleDateString('sw-TZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const certNumber = generateCertificateNumber(
    studentName || 'Mwanafunzi',
    completionDate
  );

  return (
    <div>
      <div
        id="certificate-print-area"
        className="relative overflow-hidden rounded-xl border-4 border-kilimanjaro bg-surface p-10 text-center shadow-raised sm:p-14"
      >
        <div
          className="pointer-events-none absolute inset-4 rounded-lg border border-union/20"
          aria-hidden="true"
        />
        <div className="relative">
          {/* PLATFORM LOGO PLACEHOLDER */}
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-union font-display text-xl font-bold text-kilimanjaro">
            M
          </span>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {siteConfig.name}
          </p>
          <h2 className="mt-6 font-display text-2xl font-semibold text-ink sm:text-3xl">
            Cheti cha Kukamilisha
          </h2>
          <p className="mt-6 text-sm uppercase tracking-widest text-muted">
            Kimetolewa kwa
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-kilimanjaro-700 sm:text-4xl">
            {studentName || 'Jina la Mwanafunzi'}
          </p>
          <p className="mx-auto mt-6 max-w-md text-sm text-ink/70">
            kwa kukamilisha kwa mafanikio <strong>{courseName}</strong> kwenye jukwaa la{' '}
            {siteConfig.name}.
          </p>

          <div className="mx-auto mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-ink/10 pt-6 text-left">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wide text-muted">
                Tarehe
              </p>
              <p className="mt-1 text-sm font-medium text-ink">{dateLabel}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wide text-muted">
                Namba ya Cheti
              </p>
              <p className="mt-1 font-mono text-sm font-medium text-ink">{certNumber}</p>
            </div>
          </div>

          <div className="mx-auto mt-10 flex max-w-md items-center justify-between">
            <div className="text-left">
              {/* DIGITAL SIGNATURE PLACEHOLDER */}
              <div className="h-8 w-28 border-b border-ink/30" />
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-muted">
                Sahihi ya Kidijitali
              </p>
            </div>
            {/* QR CODE PLACEHOLDER */}
            <div className="flex h-16 w-16 items-center justify-center rounded border border-dashed border-ink/20 font-mono text-[9px] text-muted">
              QR
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-3 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-pill bg-union px-6 py-3 font-body text-sm font-semibold text-white hover:bg-union-600"
        >
          <FiPrinter size={15} /> Chapisha
        </button>
        <button
          type="button"
          disabled
          title="Kipengele cha kupakua PDF kitaongezwa baadaye"
          className="inline-flex items-center gap-2 rounded-pill border-2 border-ink/15 px-6 py-3 font-body text-sm font-semibold text-muted disabled:cursor-not-allowed"
        >
          <FiDownload size={15} /> Pakua PDF
        </button>
      </div>
    </div>
  );
}
