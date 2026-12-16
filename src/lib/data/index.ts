import "server-only";
import { demoStore } from "./demo";
import { supabaseStore } from "./supabase";
import type { Store } from "./types";

let store: Store | undefined;

/** Supabase when its keys are set, otherwise the in-memory demo store. */
export function getStore(): Store {
  if (store) return store;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  store = url && key ? supabaseStore(url, key) : demoStore;
  return store;
}

export * from "./types";
