"use client";

import { useSyncExternalStore } from "react";
import {
  STORE_CHANGE_EVENT,
  getActiveLocations,
  getCurrentUser,
  getLocations,
  getPosts,
  getRewards,
  getUsers,
  seedIfEmpty,
} from "./store";
import type { AtmLocation, Post, User } from "./types";
import type { Reward } from "./rewards";

function subscribeStore(callback: () => void): () => void {
  seedIfEmpty();
  window.addEventListener(STORE_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(STORE_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

const EMPTY_USERS: User[] = [];
const EMPTY_POSTS: Post[] = [];
const EMPTY_LOCATIONS: AtmLocation[] = [];
const EMPTY_REWARDS: Reward[] = [];

const emptySubscribe = () => () => {};

export function useMounted(): boolean {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function useUsers(): User[] {
  return useSyncExternalStore(subscribeStore, getUsers, () => EMPTY_USERS);
}

export function useCurrentUser(): User | null {
  return useSyncExternalStore(subscribeStore, getCurrentUser, () => null);
}

export function usePosts(): Post[] {
  return useSyncExternalStore(subscribeStore, getPosts, () => EMPTY_POSTS);
}

export function useActiveLocations(): AtmLocation[] {
  return useSyncExternalStore(subscribeStore, getActiveLocations, () => EMPTY_LOCATIONS);
}

export function useLocations(): AtmLocation[] {
  return useSyncExternalStore(subscribeStore, getLocations, () => EMPTY_LOCATIONS);
}

export function useRewards(): Reward[] {
  return useSyncExternalStore(subscribeStore, getRewards, () => EMPTY_REWARDS);
}
