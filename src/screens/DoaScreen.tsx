import React, { useMemo, useState } from 'react';
import { Bookmark, ChevronRight, Search, X } from 'lucide-react';
import { DOA_LIST, DoaCategory, DoaItem } from '../data/doa';

interface DoaScreenProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  initialOpenId?: string | null;
  onClearInitialOpen?: () => void;
}

export const DoaScreen: React.FC<DoaScreenProps> = ({
  savedIds,
  onToggleSave,
  initialOpenId,
  onClearInitialOpen,
}) => {
  const [activeTab, setActiveTab] = useState<'Semua' | DoaCategory | 'Tersimpan'>('Semua');
  const [query, setQuery] = useState('');
  const [activeDoa, setActiveDoa] = useState<DoaItem | null>(() => {
    if (!initialOpenId) return null;
    return DOA_LIST.find((d) => d.id === initialOpenId) || null;
  });

  const filtered = useMemo(() => {
    return DOA_LIST.filter((d) => {
      if (activeTab === 'Tersimpan' && !savedIds.includes(d.id)) return false;
      if (
        activeTab !== 'Semua' &&
        activeTab !== 'Tersimpan' &&
        d.category !== activeTab
      ) {
        return false;
      }
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        d.title.toLowerCase().includes(q) ||
        d.translation.toLowerCase().includes(q) ||
        d.subtitle.toLowerCase().includes(q) ||
        d.latin.toLowerCase().includes(q)
      );
    });
  }, [activeTab, query, savedIds]);

  const closeDoa = () => {
    setActiveDoa(null);
    onClearInitialOpen?.();
  };

  return (
    <div className="flex flex-col gap-3 px-5 pb-28 pt-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-bold text-[var(--text-primary)]">
            Doa &amp; Dzikir
          </h1>
          <p className="text-[12px] text-[var(--text-secondary)]">
            Doa Harian, Adzan &amp; Dzikir Pagi Petang
          </p>
        </div>
        <button
          onClick={() =>
            setActiveTab((prev) => (prev === 'Tersimpan' ? 'Semua' : 'Tersimpan'))
          }
          className="rounded-full bg-[var(--sage-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--olive-primary)] active:scale-95"
        >
          ★ Tersimpan ({savedIds.length})
        </button>
      </div>

      {/* Loreng Dzikir Pagi & Petang Hero Card */}
      <div className="camo-banner rounded-[22px] border border-[#6D8269]/40 p-4 shadow-md">
        <div className="flex items-center justify-between">
          <span className="camo-sub text-[11px] font-bold tracking-[0.08em] text-[#FFE099]">
            DZIKIR PAGI &amp; PETANG
          </span>
          <span className="camo-sub text-[11px] text-[#F0F5F0]">
            Sunnah Harian
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div>
            <div className="camo-title text-[19px] font-extrabold text-white">
              Dzikir Pagi &amp; Petang
            </div>
            <div className="camo-sub text-[12px] text-[#F0F5F0]">
              Perlindungan &amp; ketenangan hati harian
            </div>
          </div>
          <button
            onClick={() => setActiveTab('Pagi & Petang')}
            className="shrink-0 rounded-full bg-[#F2C97D] px-3.5 py-2 text-[12px] font-extrabold text-[#111612] shadow-xs active:scale-95"
          >
            Mulai →
          </button>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-3/5 rounded-full bg-[#F2C97D]" />
        </div>
      </div>

      {/* Segmented Category Tabs */}
      <div className="grid grid-cols-4 gap-1 rounded-[16px] border border-[var(--border-card)] bg-[var(--bg-card)] p-1 backdrop-blur-xs">
        {(['Semua', 'Harian', 'Sholat', 'Pagi & Petang'] as const).map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-[12px] px-1 py-2 text-[11px] font-bold transition-colors ${
                active
                  ? 'bg-[#3D523E] text-white dark:bg-[#F2C97D] dark:text-[#111612]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {tab === 'Pagi & Petang' ? 'Dzikir' : tab}
            </button>
          );
        })}
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-2 rounded-[14px] border border-[var(--border-card)] bg-[var(--bg-card)] px-3.5 py-2.5 backdrop-blur-xs">
        <Search className="h-4 w-4 text-[var(--text-muted)]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari doa harian atau dzikir..."
          className="w-full bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        {query && (
          <button onClick={() => setQuery('')} className="text-[var(--text-muted)]">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Doa List */}
      <div className="flex flex-col gap-2">
        {filtered.map((doa) => (
          <button
            key={doa.id}
            onClick={() => setActiveDoa(doa)}
            className={`flex items-center justify-between rounded-[16px] border px-3.5 py-3 text-left backdrop-blur-xs transition-transform active:scale-[0.99] ${
              doa.popular
                ? 'border-[#D9A74A] bg-[var(--sage-active)]'
                : 'border-[var(--border-card)] bg-[var(--bg-card)]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] text-[12px] font-bold ${
                  doa.popular
                    ? 'bg-[#FBF3E1] text-[#8E6E2E] dark:bg-[#2C2618] dark:text-[#F2C97D]'
                    : 'bg-[var(--sage-soft)] text-[var(--olive-primary)]'
                }`}
              >
                {doa.number}
              </div>
              <div>
                <div className="text-[14px] font-bold text-[var(--text-primary)]">
                  {doa.title}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)]">
                  {doa.subtitle}
                </div>
              </div>
            </div>
            {doa.popular ? (
              <span className="shrink-0 rounded-full bg-[#FBF3E1] px-2.5 py-1 text-[10px] font-bold text-[#8E6E2E] dark:bg-[#2C2618] dark:text-[#F2C97D]">
                Populer
              </span>
            ) : (
              <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            )}
          </button>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-[16px] border border-[var(--border-card)] bg-[var(--bg-card)] p-6 text-center text-[13px] text-[var(--text-secondary)]">
            Belum ada doa yang cocok.
          </div>
        )}
      </div>

      {/* Doa Detail Bottom Sheet Modal */}
      {activeDoa && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-xs">
          <div className="max-h-[82vh] w-full max-w-[420px] overflow-y-auto rounded-[24px] border border-[var(--border-card)] bg-[var(--bg-nav)] p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--gold-deep)]">
                  {activeDoa.category} • {activeDoa.reference}
                </span>
                <h2 className="mt-0.5 text-[18px] font-bold text-[var(--text-primary)]">
                  {activeDoa.title}
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onToggleSave(activeDoa.id)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border ${
                    savedIds.includes(activeDoa.id)
                      ? 'border-[#D9A74A] bg-[#FBF3E1] text-[#8E6E2E] dark:bg-[#2C2618] dark:text-[#F2C97D]'
                      : 'border-[var(--border-card)] text-[var(--text-muted)]'
                  }`}
                >
                  <Bookmark className="h-4 w-4" />
                </button>
                <button
                  onClick={closeDoa}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-card)] text-[var(--text-muted)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-[16px] border border-[var(--border-card)] bg-[var(--sage-soft)]/50 p-4 text-right">
              <p
                dir="rtl"
                className="font-arabic text-[24px] leading-[2.1] text-[var(--text-primary)]"
              >
                {activeDoa.arabic}
              </p>
            </div>

            <div className="mt-4">
              <div className="text-[11px] font-bold tracking-wider text-[var(--olive-primary)]">
                BACAAN LATIN
              </div>
              <p className="mt-1 text-[13px] italic leading-relaxed text-[var(--text-secondary)]">
                {activeDoa.latin}
              </p>
            </div>

            <div className="mt-3.5">
              <div className="text-[11px] font-bold tracking-wider text-[var(--olive-primary)]">
                ARTINYA
              </div>
              <p className="mt-1 text-[14px] leading-relaxed text-[var(--text-primary)]">
                {activeDoa.translation}
              </p>
            </div>

            <button
              onClick={closeDoa}
              className="mt-5 w-full rounded-[14px] bg-[#3D523E] py-3 text-[14px] font-bold text-white dark:bg-[#F2C97D] dark:text-[#111612]"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
