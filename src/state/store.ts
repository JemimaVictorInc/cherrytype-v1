import { create } from "zustand";

type Book = { title: string; author: string; chapters: string[] };
type Store = {
  book: Book;
  autonomy: number; // 0..100
  setBook: (b: Book) => void;
  setAutonomy: (n: number) => void;
};

export const useStore = create<Store>((set) => ({
  book: { title: "", author: "", chapters: [] },
  autonomy: 50,
  setBook: (book) => set({ book }),
  setAutonomy: (autonomy) => set({ autonomy }),
}));
