import { SIGNED_OUT } from "@madela/api/auth/constants/session";
import {
  type Session,
  sessionSchema,
} from "@madela/api/auth/schemas/auth-schemas";
import { z } from "zod";
import { create } from "zustand";
import { type PersistStorage, persist } from "zustand/middleware";

const savedSessionSchema = z.object({
  remember: z.boolean(),
  session: sessionSchema.nullable(),
});

type SavedSession = z.output<typeof savedSessionSchema>;

interface SessionStore extends SavedSession {
  endSession: () => void;
  startSession: (session: Session, remember: boolean) => void;
}

const removeSavedSession = (name: string) => {
  localStorage.removeItem(name);
  sessionStorage.removeItem(name);
};

const sessionPersistStorage: PersistStorage<SavedSession> = {
  getItem: (name) => {
    const saved = sessionStorage.getItem(name) ?? localStorage.getItem(name);
    return saved ? JSON.parse(saved) : null;
  },
  removeItem: removeSavedSession,
  setItem: (name, value) => {
    removeSavedSession(name);

    if (value.state.session) {
      const storage = value.state.remember ? localStorage : sessionStorage;
      storage.setItem(name, JSON.stringify(value));
    }
  },
};

export const useSessionStore = create<SessionStore>()(
  persist(
    (set) => ({
      ...SIGNED_OUT,
      endSession: () => set(SIGNED_OUT),
      startSession: (session, remember) => set({ remember, session }),
    }),
    {
      merge: (saved, current) => ({
        ...current,
        ...savedSessionSchema.safeParse(saved).data,
      }),
      name: "madela-session",
      partialize: ({ remember, session }) => ({ remember, session }),
      storage: sessionPersistStorage,
    }
  )
);

/** The session lasts as long as its refresh token; requests renew the access token. */
export function getActiveSession(): Session | null {
  const { session } = useSessionStore.getState();
  const isActive =
    session !== null &&
    Date.parse(session.refreshTokenExpiresAtUtc) > Date.now();

  return isActive ? session : null;
}
