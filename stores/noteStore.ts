import { create } from "zustand";
import { persist } from "zustand/middleware";

type Note = {
  title: string;
  content: string;
  tag: string;
};

type NoteState = Note & {
  setDraft: (draft: Partial<Note>) => void;
  clearDraft: () => void;
};

const initialDraft: Note = { title: "", content: "", tag: "Todo" };

export const useNoteStore = create<NoteState>()(
  persist(
    (set) => ({
      ...initialDraft,
      setDraft: (draft) => set(draft),
      clearDraft: () => set(initialDraft),
    }),
    { name: "note-draft" },
  ),
);
