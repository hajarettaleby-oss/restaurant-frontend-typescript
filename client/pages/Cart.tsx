import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart } from "lucide-react";
import Layout from "@/components/Layout";
import { MenuItem } from "@/data/menu";

interface CartItem {
  item: MenuItem;
  quantity: number;
}

// Sample cart data - in real app this would come from context
const sampleCart: CartItem[] = [
  {
    item: {
      id: "main-1",
      name: "Wagyu Beef Tenderloin",
      category: "mains",
      description: "Japanese A5 Wagyu with truffle jus and seasonal vegetables",
      price: 68,
      rating: 4.9,
      reviews: 289,
    },
    quantity: 2,
  },
  {
    item: {
      id: "des-1",
      name: "Chocolate Soufflé",
      category: "desserts",
      description: "Light chocolate soufflé with Grand Marnier and vanilla cream",
      price: 14,
      rating: 4.9,
      reviews: 234,
      vegetarian: true,
    },
    quantity: 1,
  },
];

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>(sampleCart);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <Layout>
      <div className="min-h-screen pt-12 px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="text-3xl">🛒</div>
            <div>
              <h1 className="text-4xl font-serif font-bold">Your Cart</h1>
              <p className="text-muted-foreground">
                {cartItems.length} item{cartItems.length !== 1 ? "s" : ""} in your cart
              </p>
            </div>
          </motion.div>

          {cartItems.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                <AnimatePresence mode="popLayout">
                  {cartItems.map((cartItem, idx) => (
                    <motion.div
                      key={cartItem.item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 100 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="bg-card border border-border rounded-lg p-6 flex gap-6 items-start"
                    >
                      {/* Image Placeholder */}
                      <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg flex items-center justify-center flex-shrink-0">
                        <div className="text-3xl opacity-30">🍽️</div>
                      </div>

                      {/* Item Details */}
                      <div className="flex-1">
                        <h3 className="text-lg font-serif font-bold text-foreground mb-1">
                          {cartItem.item.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {cartItem.item.description}
                        </p>

                        {/* Quantity Control */}
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-muted-foreground">
                            Qty:
                          </span>
                          <div className="flex items-center gap-2 bg-background rounded-lg p-1">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() =>
                                updateQuantity(
                                  cartItem.item.id,
                                  cartItem.quantity - 1
                                )
                              }
                              className="w-8 h-8 flex items-center justify-center hover:bg-primary/10 rounded transition-colors"
                            >
                              <Minus size={16} className="text-primary" />
                            </motion.button>
                            <span className="w-6 text-center font-semibold text-foreground">
                              {cartItem.quantity}
                            </span>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() =>
                                updateQuantity(
                                  cartItem.item.id,
                                  cartItem.quantity + 1
                                )
                              }
                              className="w-8 h-8 flex items-center justify-center hover:bg-primary/10 rounded transition-colors"
                            >
                              <Plus size={16} className="text-primary" />
                            </motion.button>
                          </div>
                        </div>
                      </div>

                      {/* Price and Remove */}
                      <div className="text-right flex flex-col items-end gap-3">
                        <div>
                          <p className="text-xs text-muted-foreground">
                            ${cartItem.item.price} each
                          </p>
                          <motion.p
                            key={`${cartItem.item.id}-price`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-xl font-serif font-bold text-primary"
                          >
                            ${(cartItem.item.price * cartItem.quantity).toFixed(
                              2
                            )}
                          </motion.p>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeItem(cartItem.item.id)}
                          className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-1"
              >
                <div className="sticky top-24 bg-card border border-border rounded-lg p-6 space-y-4">
                  <h3 className="text-lg font-serif font-bold text-foreground">
                    Order Summary
                  </h3>

                  {/* Summary Lines */}
                  <div className="space-y-3 pt-4 border-t border-border">
                    <div className="flex justify-between text-foreground">
                      <span>Subtotal</span>
                      <motion.span
                        key={`subtotal-${subtotal}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-semibold"
                      >
                        ${subtotal.toFixed(2)}
                      </motion.span>
                    </div>

                    <div className="flex justify-between text-foreground">
                      <span>Tax (10%)</span>
                      <motion.span
                        key={`tax-${tax}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-semibold"
                      >
                        ${tax.toFixed(2)}
                      </motion.span>
                    </div>

                    <div className="flex justify-between pt-3 border-t border-border">
                      <span className="font-semibold text-foreground">
                        Total
                      </span>
                      <motion.span
                        key={`total-${total}`}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-2xl font-serif font-bold text-primary"
                      >
                        ${total.toFixed(2)}
                      </motion.span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group"
                  >
                    Proceed to Checkout
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </motion.button>

                  {/* Secondary Actions */}
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href="/menu"
                    className="block w-full py-3 border border-primary text-primary text-center rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    Continue Shopping
                  </motion.a>

                  {/* Info Message */}
                  <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg text-xs text-muted-foreground">
                    🎁 Free appetizer with orders over $100
                  </div>
                </div>
              </motion.div>
            </div>
          ) : (
            // Empty Cart
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center min-h-96"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="text-6xl mb-6"
              >
                🛒
              </motion.div>
              <h2 className="text-3xl font-serif font-bold mb-2">
                Your cart is empty
              </h2>
              <p className="text-muted-foreground mb-8">
                Explore our menu to find your favorite dishes
              </p>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/menu"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all flex items-center gap-2"
              >
                <ShoppingCart size={20} />
                Browse Menu
              </motion.a>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
}
