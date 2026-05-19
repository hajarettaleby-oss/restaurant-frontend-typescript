import { motion } from "framer-motion";
import { Star, Leaf, Flame, Wheat } from "lucide-react";
import { MenuItem } from "@/data/menu";

interface MenuItemCardProps {
  item: MenuItem;
  onViewDetails: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuItemCard({
  item,
  onViewDetails,
  onAddToCart,
}: MenuItemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8 }}
      className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary transition-all"
    >
      {/* Image Placeholder */}
      <div className="relative w-full h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center overflow-hidden">
        <div className="text-5xl opacity-20">🍽️</div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Name and Price */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className="font-serif font-bold text-lg text-foreground group-hover:text-primary transition-colors">
              {item.name}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {item.description}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                className={
                  i < Math.floor(item.rating)
                    ? "fill-primary text-primary"
                    : "text-muted-foreground"
                }
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {item.rating} ({item.reviews})
          </span>
        </div>

        {/* Badges */}
        <div className="flex gap-2 flex-wrap">
          {item.vegetarian && (
            <div className="flex items-center gap-1 px-2 py-1 bg-green-500/10 rounded text-green-400 text-xs">
              <Leaf size={12} />
              <span>Vegetarian</span>
            </div>
          )}
          {item.spicy && (
            <div className="flex items-center gap-1 px-2 py-1 bg-red-500/10 rounded text-red-400 text-xs">
              <Flame size={12} />
              <span>Spicy</span>
            </div>
          )}
          {item.glutenFree && (
            <div className="flex items-center gap-1 px-2 py-1 bg-blue-500/10 rounded text-blue-400 text-xs">
              <Wheat size={12} />
              <span>Gluten Free</span>
            </div>
          )}
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className="text-xl font-serif font-bold text-primary">
            ${item.price}
          </span>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onViewDetails(item)}
              className="px-3 py-2 text-xs border border-primary text-primary rounded hover:bg-primary/10 transition-colors"
            >
              Details
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAddToCart(item)}
              className="px-3 py-2 text-xs bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
            >
              Add
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
