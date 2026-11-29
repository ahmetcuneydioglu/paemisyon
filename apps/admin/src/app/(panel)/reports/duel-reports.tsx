'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Card, ErrorBox, Spinner } from '@/components/ui';
import { api } from '@/lib/api';

type Status = 'open' | 'resolved' | 'dismissed';
interface DuelReportItem {
  id: string;
  reason: 'room_name' | 'player_name' | 'behavior' | 'other';
  message: string | null;
  /** Şikâyet anındaki salon adı ve oyuncunun görünen adı (sonradan değişse de durur). */
  roomName: string | null;
  targetName: string | null;
  reporterEmail: string;
  status: Status;
  createdAt: string;
  target: { id: string; email: string; displayName: string; openReports: number } | null;
  match: { id: string; name: string | null; phase: string; kind: string } | null;
}
interface Paged {
  items: DuelReportItem[];
  total: number;
  page: number;
  pageSize: number;
}

const NEDEN: Record<DuelReportItem['reason'], string> = {
  room_name: 'Uygunsuz salon adı',
  player_name: 'Uygunsuz kullanıcı adı',
  behavior: 'Hile ya da kötü davranış',
  other: 'Diğer',
};
type Islem = 'resolved' | 'dismissed' | 'clear-room-name' | 'reset-player-name';

/**
 * Düello şikâyetleri (Doc 59 §13). Salon adı şikâyetinde adı kaldır, kullanıcı adı şikâyetinde
 * adı sıfırla; ikisi de şikâyeti çözer. Kalanlar elle kapatılır.
 */
export function DuelReports({ status }: { status: Status }) {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const q = useQuery({
    queryKey: ['reports', 'duel', status, page],
    queryFn: () => api<Paged>(`/admin/duel/reports?status=${status}&page=${page}`),
  });
  const islem = useMutation({
    mutationFn: ({ id, tur }: { id: string; tur: Islem }) =>
      tur === 'resolved' || tur === 'dismissed'
        ? api(`/admin/duel/reports/${id}/status`, { method: 'POST', body: { status: tur } })
        : api(`/admin/duel/reports/${id}/${tur}`, { method: 'POST' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reports', 'duel'] }),
  });
  const onayla = (id: string, tur: Islem, soru: string) => {
    if (window.confirm(soru)) islem.mutate({ id, tur });
  };

  if (q.isPending) return <Spinner />;
  if (q.isError) return <ErrorBox error={q.error} onRetry={() => q.refetch()} />;
  if (q.data.items.length === 0)
    return (
      <Card>
        <p className="text-sm text-slate-500">{status === 'open' ? '🎉 Açık şikâyet yok.' : 'Bu durumda şikâyet yok.'}</p>
      </Card>
    );
  const totalPages = Math.max(1, Math.ceil(q.data.total / q.data.pageSize));

  return (
    <>
      {islem.isError && (
        <div className="mb-4">
          <ErrorBox error={islem.error} />
        </div>
      )}
      <div className="space-y-3">
        {q.data.items.map((r) => {
          const adDegisti = r.reason === 'room_name' && !!r.match && r.match.name !== r.roomName;
          return (
            <Card key={r.id}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700">{NEDEN[r.reason]}</span>
                    {r.target && r.target.openReports > 1 && (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800" title="Bu kullanıcı hakkındaki açık şikâyet sayısı">
                        {r.target.openReports} açık şikâyet
                      </span>
                    )}
                  </div>
                  <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                    {r.roomName && (
                      <>
                        <dt className="text-slate-500">Salon adı</dt>
                        <dd className="font-medium text-slate-900">
                          “{r.roomName}”
                          {r.match ? <span className="ml-2 text-xs font-normal text-slate-500">{r.match.phase === 'lobby' ? 'lobide, hâlâ görünür' : r.match.phase === 'finished' || r.match.phase === 'cancelled' ? 'maç bitti' : 'oyun sürüyor'}</span> : <span className="ml-2 text-xs font-normal text-slate-500">maç silindi</span>}
                        </dd>
                      </>
                    )}
                    {r.targetName && (
                      <>
                        <dt className="text-slate-500">{r.reason === 'room_name' ? 'Kuran' : 'Oyuncu'}</dt>
                        <dd className="text-slate-900">
                          <span className="font-medium">{r.target?.displayName ?? r.targetName}</span>
                          {r.target ? <span className="ml-2 text-xs text-slate-500">{r.target.email}</span> : <span className="ml-2 text-xs text-slate-500">hesap silindi</span>}
                        </dd>
                      </>
                    )}
                  </dl>
                  {r.message && <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">💬 {r.message}</p>}
                  {status === 'open' && adDegisti ? <p className="mt-1 text-xs text-sky-800">Salon adı şikâyetten sonra değişmiş; şu anki adı: “{r.match?.name}”.</p> : null}
                  <div className="mt-1 text-xs text-slate-400">
                    Şikâyet eden: {r.reporterEmail} · {new Date(r.createdAt).toLocaleString('tr-TR')}
                  </div>
                </div>
                {status === 'open' && (
                  <div className="flex shrink-0 flex-col gap-2">
                    {r.reason === 'room_name' && r.match && (
                      <button
                        onClick={() => onayla(r.id, 'clear-room-name', `“${r.match?.name ?? r.roomName}” adı kaldırılsın mı? Salon “Salon” adıyla görünür ve bu salonun ad şikâyetleri kapanır.`)}
                        disabled={islem.isPending}
                        className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700 disabled:opacity-50"
                      >
                        Salon adını kaldır
                      </button>
                    )}
                    {r.reason === 'player_name' && r.target && (
                      <button
                        onClick={() => onayla(r.id, 'reset-player-name', `“${r.target?.displayName}” adı sıfırlansın mı? Kullanıcı “Aday” olarak görünür; profilinden yeni ad girebilir.`)}
                        disabled={islem.isPending}
                        className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700 disabled:opacity-50"
                      >
                        Adı sıfırla
                      </button>
                    )}
                    <button onClick={() => islem.mutate({ id: r.id, tur: 'resolved' })} disabled={islem.isPending} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50">
                      ✓ Çözüldü
                    </button>
                    <button onClick={() => islem.mutate({ id: r.id, tur: 'dismissed' })} disabled={islem.isPending} className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-50">
                      Yok say
                    </button>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span>{q.data.total} şikâyet</span>
        <div className="flex items-center gap-2">
          <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-slate-300 px-3 py-1.5 disabled:opacity-40">
            ← Önceki
          </button>
          <span>
            {page} / {totalPages}
          </span>
          <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-slate-300 px-3 py-1.5 disabled:opacity-40">
            Sonraki →
          </button>
        </div>
      </div>
    </>
  );
}
