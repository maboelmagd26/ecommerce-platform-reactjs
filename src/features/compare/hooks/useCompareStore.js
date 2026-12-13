import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCompareStore = create()(
  persist(
    (set, get) => ({
      cmpIdsList: [],
      addToCompare: (productId) => {
        if (get().isInCompareList(productId)) return;

        set((state) => {
          const updatedList =
            state.cmpIdsList.length >= 2
              ? [...state.cmpIdsList.slice(1), productId]
              : [...state.cmpIdsList, productId];

          return { cmpIdsList: updatedList };
        });
      },

      swapCompare: () => {
        const [first, second] = get().cmpIdsList;
        if (!first || !second) return;
        set({
          cmpIdsList: [second, first],
        });
      },
      setProductAtIndex: (productId, index) => {
        set((state) => {
          if (productId !== null && state.cmpIdsList.includes(productId))
            return state;
          const updatedList = [...state.cmpIdsList];
          updatedList[index] = productId;
          return { cmpIdsList: updatedList };
        });
      },
      removeFromCompare: (productId) => {
        if (!get().isInCompareList(productId)) return;
        set((state) => ({
          cmpIdsList: state.cmpIdsList.filter((cmpId) => cmpId !== productId),
        }));
      },

      toggleCompare: (productId) => {
        get().isInCompareList(productId)
          ? get().removeFromCompare(productId)
          : get().addToCompare(productId);
      },

      clearCompare: () => set({ cmpIdsList: [] }),

      isInCompareList: (productId) => {
        return get().cmpIdsList.includes(productId);
      },
    }),
    {
      name: "compare-storage",
      partialize: (state) => ({ cmpIdsList: state.cmpIdsList }),
    },
  ),
);
export default useCompareStore;
