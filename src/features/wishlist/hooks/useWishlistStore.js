import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWishlistStore = create()(
  persist(
    (set, get) => ({
      items: [],

      addToWishlist: (product) => {
        if (get().isInWishlist(product.id)) return;

        set((state) => ({
          items: [...state.items, product],
        }));
      },

      removeFromWishlist: (productId) => {
        if (!get().isInWishlist(productId)) return;

        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        }));
      },

      toggleWishList: (product) => {
        get().isInWishlist(product.id)
          ? get().removeFromWishlist(product.id)
          : get().addToWishlist(product);
      },

      isInWishlist: (productId) => {
        return get().items.some((item) => item.id === productId);
      },
    }),
    {
      name: "wishlist-storage",
    },
  ),
);
export default useWishlistStore;
