import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  LogOut,
  ChefHat,
  Timer,
} from "lucide-react";
import Layout from "@/components/Layout";

type OrderStatus = "pending" | "preparing" | "ready";

interface Order {
  id: string;
  items: string[];
  status: OrderStatus;
  prepTime: number;
  specialNotes?: string;
  tableNumber: number;
}

export default function ChefDashboard() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-001",
      items: ["Wagyu Beef Tenderloin", "Seasonal Vegetables"],
      status: "preparing",
      prepTime: 8,
      tableNumber: 5,
      specialNotes: "No salt on vegetables",
    },
    {
      id: "ORD-002",
      items: ["Dover Sole", "Lemon Sauce"],
      status: "preparing",
      prepTime: 12,
      tableNumber: 3,
    },
    {
      id: "ORD-003",
      items: ["Chocolate Soufflé"],
      status: "pending",
      prepTime: 15,
      tableNumber: 7,
      specialNotes: "Extra chocolate drizzle",
    },
    {
      id: "ORD-004",
      items: ["Lobster Thermidor"],
      status: "ready",
      prepTime: 0,
      tableNumber: 2,
    },
  ]);

  const updateOrderStatus = (id: string, newStatus: OrderStatus) => {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: newStatus, prepTime: 0 } : order
      )
    );
  };

  const pendingOrders = orders.filter((o) => o.status === "pending");
  const preparingOrders = orders.filter((o) => o.status === "preparing");
  const readyOrders = orders.filter((o) => o.status === "ready");

  const getStatusColor = (
    status: OrderStatus
  ): string => {
    switch (status) {
      case "pending":
        return "from-yellow-500/20 to-yellow-500/5 border-yellow-500/30";
      case "preparing":
        return "from-blue-500/20 to-blue-500/5 border-blue-500/30";
      case "ready":
        return "from-green-500/20 to-green-500/5 border-green-500/30";
    }
  };

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return <AlertCircle size={20} className="text-yellow-400" />;
      case "preparing":
        return <Timer size={20} className="text-blue-400" />;
      case "ready":
        return <CheckCircle size={20} className="text-green-400" />;
    }
  };

  const OrderColumn = ({
    title,
    orders,
    status,
  }: {
    title: string;
    orders: Order[];
    status: OrderStatus;
  }) => (
    <div className="flex-1">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        {/* Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          {getStatusIcon(status)}
          <h3 className="text-lg font-serif font-bold">{title}</h3>
          <span className="ml-auto px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-semibold">
            {orders.length}
          </span>
        </div>

        {/* Orders */}
        <AnimatePresence mode="popLayout">
          {orders.length > 0 ? (
            orders.map((order, idx) => (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`bg-gradient-to-br ${getStatusColor(status)} border rounded-lg p-4 space-y-3`}
              >
                {/* Order Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-foreground">
                      Order {order.id}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Table {order.tableNumber}
                    </p>
                  </div>
                  {order.prepTime > 0 && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Est. time</p>
                      <p className="text-lg font-bold text-primary">
                        {order.prepTime}m
                      </p>
                    </div>
                  )}
                </div>

                {/* Items */}
                <div className="space-y-1 py-3 border-y border-border/50">
                  {order.items.map((item, i) => (
                    <p key={i} className="text-sm text-foreground">
                      • {item}
                    </p>
                  ))}
                </div>

                {/* Special Notes */}
                {order.specialNotes && (
                  <div className="p-2 bg-black/20 rounded text-xs text-yellow-300">
                    📝 {order.specialNotes}
                  </div>
                )}

                {/* Action Button */}
                {status !== "ready" && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (status === "pending") {
                        updateOrderStatus(order.id, "preparing");
                      } else if (status === "preparing") {
                        updateOrderStatus(order.id, "ready");
                      }
                    }}
                    className="w-full py-2 bg-primary text-primary-foreground rounded font-semibold hover:bg-primary/90 transition-colors text-sm"
                  >
                    {status === "pending"
                      ? "Start Cooking"
                      : "Mark Ready for Service"}
                  </motion.button>
                )}

                {status === "ready" && (
                  <div className="w-full py-2 text-center bg-green-500/20 text-green-400 rounded font-semibold text-sm">
                    ✓ Ready for Service
                  </div>
                )}
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <p className="text-muted-foreground text-sm">No orders</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );

  return (
    <Layout>
      <div className="min-h-screen pt-12 px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <ChefHat size={32} className="text-primary" />
                <div>
                  <h1 className="text-4xl font-serif font-bold">Chef Station</h1>
                  <p className="text-muted-foreground">Manage active orders</p>
                </div>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <LogOut size={18} />
              <span>Log Out</span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            {[
              {
                label: "Pending",
                count: pendingOrders.length,
                icon: AlertCircle,
                color: "yellow",
              },
              {
                label: "Preparing",
                count: preparingOrders.length,
                icon: Timer,
                color: "blue",
              },
              {
                label: "Ready",
                count: readyOrders.length,
                icon: CheckCircle,
                color: "green",
              },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className={`bg-${stat.color}-500/10 border border-${stat.color}-500/30 rounded-lg p-4 text-center`}
                >
                  <Icon size={24} className={`text-${stat.color}-400 mx-auto mb-2`} />
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-serif font-bold text-primary">
                    {stat.count}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Orders Board */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            <OrderColumn
              title="Pending Orders"
              orders={pendingOrders}
              status="pending"
            />
            <OrderColumn
              title="Preparing"
              orders={preparingOrders}
              status="preparing"
            />
            <OrderColumn
              title="Ready for Service"
              orders={readyOrders}
              status="ready"
            />
          </motion.div>

          {/* Info Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 bg-primary/5 border border-primary/20 rounded-lg p-6 text-center"
          >
            <p className="text-muted-foreground">
              Keep up the excellent work! All orders are being prepared to our high standards.
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
