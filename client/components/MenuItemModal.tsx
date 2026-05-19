import { motion } from "framer-motion";
import { X, Star, Leaf, Flame, Wheat, ShoppingCart } from "lucide-react";
import { MenuItem } from "@/data/menu";
import { useState } from "react";

interface MenuItemModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

export default function MenuItemModal({
  item,
  isOpen,
  onClose,
  onAddToCart,
}: MenuItemModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !item) return null;

  const handleAddToCart = () => {
    onAddToCart(item, quantity);
    setQuantity(1);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 z-40"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 bg-card border border-border rounded-lg max-w-2xl mx-auto max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-card">
          <h2 className="text-2xl font-serif font-bold text-foreground">
            {item.name}
          </h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
          >
            <X size={24} className="text-foreground" />
          </motion.button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Image Placeholder */}
          <div className="w-full h-64 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg flex items-center justify-center">
            <div className="text-6xl opacity-20">🍽️</div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2">
              DESCRIPTION
            </h3>
            <p className="text-foreground text-lg leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Rating */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3">
              CUSTOMER REVIEWS
            </h3>
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.floor(item.rating)
                        ? "fill-primary text-primary"
                        : "text-muted-foreground"
                    }
                  />
                ))}
              </div>
              <div>
                <p className="font-semibold text-foreground">{item.rating}</p>
                <p className="text-sm text-muted-foreground">
                  {item.reviews} reviews
                </p>
              </div>
            </div>
          </div>

          {/* Dietary Info */}
          {(item.vegetarian || item.spicy || item.glutenFree) && (
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">
                DIETARY INFO
              </h3>
              <div className="flex gap-3 flex-wrap">
                {item.vegetarian && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 rounded-lg">
                    <Leaf size={18} className="text-green-400" />
                    <span className="text-green-400 text-sm">Vegetarian</span>
                  </div>
                )}
                {item.spicy && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-red-500/10 rounded-lg">
                    <Flame size={18} className="text-red-400" />
                    <span className="text-red-400 text-sm">Spicy</span>
                  </div>
                )}
                {item.glutenFree && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-blue-500/10 rounded-lg">
                    <Wheat size={18} className="text-blue-400" />
                    <span className="text-blue-400 text-sm">Gluten Free</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Special Notes */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-muted-foreground">
              Each dish is prepared fresh by our culinary masters. Preparation
              time: 15-20 minutes. All prices include service.
            </p>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex items-center gap-4 pt-4 border-t border-border">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center border border-border rounded-lg hover:bg-primary/10 transition-colors"
              >
                −
              </button>
              <span className="w-8 text-center font-semibold text-lg text-foreground">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center border border-border rounded-lg hover:bg-primary/10 transition-colors"
              >
                +
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              <ShoppingCart size={20} />
              Add to Cart - ${(item.price * quantity).toFixed(2)}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
