import { create } from "zustand";
import data from "../data/data.json";

export const useProductStore = create((set) => ({
    products: data,
    category: "Все",

    setCategory: (cat) => set({ category: cat }),
}));
