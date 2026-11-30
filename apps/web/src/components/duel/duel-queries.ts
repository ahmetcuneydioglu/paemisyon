"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient as api } from "@/lib/api-client";
import type {
  DuelBlockedPlayer,
  DuelReportInput,
  DuelFriends,
  DuelHub,
  DuelLeaderboard,
  DuelOpenRoom,
  DuelPlayerRow,
  DuelQueueStatus,
  DuelReview,
  DuelRoomInput,
  DuelScope,
  DuelSnapshot,
} from "@/lib/duel";

/** Düello veri katmanı (Doc 59). Hak, kural, sıralama ve cümleler sunucudan; istemci yalnız gösterir. */
export const duelKeys = {
  all: ["duel"] as const,
  hub: ["duel", "hub"] as const,
  queue: ["duel", "queue"] as const,
  match: (id: string) => ["duel", "match", id] as const,
  players: (q: string) => ["duel", "players", q] as const,
  rooms: ["duel", "rooms"] as const,
  friends: ["duel", "friends"] as const,
  invitations: ["duel", "invitations"] as const,
  leaderboard: (period: string) => ["duel", "leaderboard", period] as const,
  review: (id: string) => ["duel", "review", id] as const,
  blocks: ["duel", "blocks"] as const,
};

type MatchResponse = DuelSnapshot & { myOptionId: string | null };
const scopeBody = (s: DuelScope) =>
  s.kind === "mixed"
    ? { scopeKind: "mixed" }
    : { scopeKind: s.kind, scopeId: s.id };

/** Merkez. Ekran açıkken yarım dakikada bir yenilenir: bu çağrı aynı zamanda "çevrimiçiyim" sinyalidir. */
export function useDuelHub(enabled = true) {
  return useQuery({
    queryKey: duelKeys.hub,
    queryFn: () => api<DuelHub>("/me/duel"),
    enabled,
    staleTime: 5_000,
    refetchInterval: 30_000,
  });
}

export function useDuelPlayers(q: string, enabled = true) {
  const term = q.trim();
  return useQuery({
    queryKey: duelKeys.players(term),
    queryFn: () =>
      api<{ items: DuelPlayerRow[]; onlineCount: number }>(
        `/me/duel/players${term ? `?q=${encodeURIComponent(term)}` : ""}`,
      ),
    enabled: enabled && (term.length === 0 || term.length >= 2),
    staleTime: 5_000,
    refetchInterval: term ? false : 30_000,
  });
}

export function useDuelFriends(enabled = true) {
  return useQuery({
    queryKey: duelKeys.friends,
    queryFn: () => api<DuelFriends>("/me/duel/friends"),
    enabled,
    staleTime: 5_000,
    refetchInterval: 30_000,
  });
}

/** Engellediğim oyuncular (Gizlilik bölümü); engel buradan kaldırılır. */
export function useDuelBlocks(enabled = true) {
  return useQuery({
    queryKey: duelKeys.blocks,
    queryFn: () => api<DuelBlockedPlayer[]>("/me/duel/blocks"),
    enabled,
    staleTime: 30_000,
  });
}

/**
 * Bekleyen davetler — kabuk geneli davet şeridi için. Merkez çağrısından (GET /me/duel) AYRI:
 * bu uç "çevrimiçiyim" sinyali vermez, yani şerit açık diye kişi düello listesinde çevrimiçi görünmez.
 * `poll`: kişisel kanal kapalıyken seyrek yoklama (kanal açıkken haber anında gelir).
 */
export function useDuelInvitations(enabled: boolean, poll: boolean) {
  return useQuery({
    queryKey: duelKeys.invitations,
    queryFn: () => api<DuelHub["invitations"]>("/me/duel/invitations"),
    enabled,
    staleTime: 5_000,
    refetchInterval: poll ? 60_000 : false,
  });
}

export function useOpenRooms(enabled = true) {
  return useQuery({
    queryKey: duelKeys.rooms,
    queryFn: () => api<DuelOpenRoom[]>("/me/duel/rooms"),
    enabled,
    staleTime: 3_000,
    refetchInterval: 8_000,
  });
}

/** Tek Düello Sıralaması: bütün adaylar, 1'e 1 ve salon birlikte; yalnız dönem seçilir. */
export function useDuelLeaderboard(period: "week" | "month" | "all") {
  return useQuery({
    queryKey: duelKeys.leaderboard(period),
    queryFn: () =>
      api<DuelLeaderboard>(`/me/duel/leaderboard?period=${period}`),
    staleTime: 30_000,
  });
}

export function useDuelReview(matchId: string | null) {
  return useQuery({
    queryKey: duelKeys.review(matchId ?? ""),
    queryFn: () => api<DuelReview>(`/me/duel/matches/${matchId}/review`),
    enabled: !!matchId,
    staleTime: Infinity,
  });
}

/** Arama ekranı yoklaması: kaydı canlı tutar; eşleşince `matched`, süre dolunca `timeout` döner. */
export function useDuelQueue(active: boolean) {
  return useQuery({
    queryKey: duelKeys.queue,
    queryFn: () => api<DuelQueueStatus>("/me/duel/queue"),
    enabled: active,
    staleTime: 0,
    gcTime: 0,
    refetchInterval: (query) =>
      query.state.data?.status === "searching" || !query.state.data
        ? 2_500
        : false,
  });
}

/** Düello mutasyonları tek yerde; her biri merkezi tazeler (hak, aktif maç, davetler). */
export function useDuelActions() {
  const qc = useQueryClient();
  const refresh = () => {
    void qc.invalidateQueries({ queryKey: duelKeys.hub });
    void qc.invalidateQueries({ queryKey: duelKeys.invitations });
  };
  const post = <T>(path: string, body?: unknown) =>
    api<T>(path, { method: "POST", body: body ?? {} });
  const opts = { onSettled: refresh };
  /** Arkadaşlık değişince merkez (istek sayısı), arkadaş listesi ve oyuncu aramaları tazelenir. */
  const people = () => {
    refresh();
    void qc.invalidateQueries({ queryKey: duelKeys.friends });
    void qc.invalidateQueries({ queryKey: ["duel", "players"] });
  };
  return {
    enqueue: useMutation({
      mutationFn: (scope: DuelScope) =>
        post<DuelQueueStatus>("/me/duel/queue", scopeBody(scope)),
      ...opts,
    }),
    cancelQueue: useMutation({
      mutationFn: () =>
        api<DuelQueueStatus>("/me/duel/queue", { method: "DELETE" }),
      ...opts,
    }),
    createCode: useMutation({
      mutationFn: (scope: DuelScope) =>
        post<MatchResponse>("/me/duel/code", scopeBody(scope)),
      ...opts,
    }),
    joinCode: useMutation({
      mutationFn: (code: string) =>
        post<MatchResponse>("/me/duel/join", { code }),
      ...opts,
    }),
    invite: useMutation({
      mutationFn: (v: { toUserId: string; scope: DuelScope }) =>
        post<{ id: string; expiresAt: string }>("/me/duel/invitations", {
          toUserId: v.toUserId,
          ...scopeBody(v.scope),
        }),
      onSettled: () => {
        refresh();
        void qc.invalidateQueries({ queryKey: ["duel", "players"] });
      },
    }),
    respond: useMutation({
      mutationFn: (v: { id: string; accept: boolean }) =>
        post<{ status: "accepted" | "declined"; matchId?: string }>(
          `/me/duel/invitations/${v.id}/respond`,
          { accept: v.accept },
        ),
      ...opts,
    }),
    cancelInvite: useMutation({
      mutationFn: (id: string) =>
        api<{ cancelled: boolean }>(`/me/duel/invitations/${id}`, {
          method: "DELETE",
        }),
      onSettled: () => {
        refresh();
        void qc.invalidateQueries({ queryKey: ["duel", "players"] });
      },
    }),
    createRoom: useMutation({
      mutationFn: (dto: DuelRoomInput) =>
        post<MatchResponse>("/me/duel/rooms", dto),
      ...opts,
    }),
    updateRoom: useMutation({
      mutationFn: (v: { id: string; dto: DuelRoomInput }) =>
        api<MatchResponse>(`/me/duel/rooms/${v.id}`, {
          method: "PATCH",
          body: v.dto,
        }),
    }),
    quickRoom: useMutation({
      mutationFn: () => post<MatchResponse>("/me/duel/rooms/quick"),
      ...opts,
    }),
    joinRoom: useMutation({
      mutationFn: (id: string) =>
        post<MatchResponse>(`/me/duel/rooms/${id}/join`),
      ...opts,
    }),
    ready: useMutation({
      mutationFn: (v: { id: string; ready: boolean }) =>
        post<MatchResponse>(`/me/duel/rooms/${v.id}/ready`, { ready: v.ready }),
    }),
    start: useMutation({
      mutationFn: (id: string) =>
        post<MatchResponse>(`/me/duel/rooms/${id}/start`),
    }),
    kick: useMutation({
      mutationFn: (v: { id: string; userId: string }) =>
        post<MatchResponse>(`/me/duel/rooms/${v.id}/kick`, {
          userId: v.userId,
        }),
    }),
    inviteToRoom: useMutation({
      mutationFn: (v: { id: string; userId: string }) =>
        post<{ id: string }>(`/me/duel/rooms/${v.id}/invitations`, {
          userId: v.userId,
        }),
      onSettled: () =>
        void qc.invalidateQueries({ queryKey: ["duel", "players"] }),
    }),
    friendRequest: useMutation({
      mutationFn: (userId: string) =>
        post<{ state: string }>("/me/duel/friends", { userId }),
      onSettled: people,
    }),
    friendRespond: useMutation({
      mutationFn: (v: { userId: string; accept: boolean }) =>
        post<{ state: string }>(`/me/duel/friends/${v.userId}/respond`, {
          accept: v.accept,
        }),
      onSettled: people,
    }),
    unfriend: useMutation({
      mutationFn: (userId: string) =>
        api<{ state: string }>(`/me/duel/friends/${userId}`, {
          method: "DELETE",
        }),
      onSettled: people,
    }),
    setDiscoverable: useMutation({
      mutationFn: (discoverable: boolean) =>
        api<{ discoverable: boolean }>("/me/duel/settings", {
          method: "PATCH",
          body: { discoverable },
        }),
      ...opts,
    }),
    leave: useMutation({
      mutationFn: (id: string) =>
        post<{ left: boolean }>(`/me/duel/matches/${id}/leave`),
      ...opts,
    }),
    block: useMutation({
      mutationFn: (userId: string) =>
        post<{ blocked: boolean }>("/me/duel/blocks", { userId }),
      onSettled: () => void qc.invalidateQueries({ queryKey: duelKeys.all }),
    }),
    unblock: useMutation({
      mutationFn: (userId: string) =>
        api<{ blocked: boolean }>(`/me/duel/blocks/${userId}`, {
          method: "DELETE",
        }),
      onSettled: () => void qc.invalidateQueries({ queryKey: duelKeys.all }),
    }),
    /** Şikâyet (Doc 59 §13): uygunsuz salon adı ya da oyuncu. Yalnız maçın oyuncusu gönderebilir. */
    report: useMutation({
      mutationFn: (v: DuelReportInput) =>
        post<{ id: string; alreadyReported: boolean }>("/me/duel/reports", v),
    }),
  };
}

/**
 * Düello bu kullanıcıya açık mı? (bayrak + rol; karar sunucuda). Giriş noktaları bununla çizilir;
 * kapalıyken sunucu 404 döner ve giriş hiç görünmez. Tek sefer sorulur, yoklanmaz.
 */
export function useDuelEnabled() {
  const q = useQuery({
    queryKey: ["duel", "enabled"] as const,
    queryFn: () => api<DuelHub>("/me/duel").then(() => true),
    staleTime: 10 * 60_000,
    retry: false,
  });
  return q.data === true;
}
