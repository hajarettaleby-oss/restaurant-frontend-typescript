import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Utensils,
  CheckCircle,
  Clock,
  LogOut,
  MapPin,
  Bell,
  AlertCircle,
} from "lucide-react";
import Layout from "@/components/Layout";

interface Table {
  number: number;
  guests: number;
  status: "empty" | "seated" | "waiting" | "served" | "ready-payment";
  orderTime?: string;
  specialNote?: string;
  waiter?: string;
}

export default function WaiterDashboard() {
  const [tables, setTables] = useState<Table[]>([
    {
      number: 1,
      guests: 2,
      status: "empty",
      waiter: "Sofia Garcia",
    },
    {
      number: 2,
      guests: 4,
      status: "seated",
      orderTime: "2:15 PM",
      waiter: "Sofia Garcia",
    },
    {
      number: 3,
      guests: 3,
      status: "waiting",
      orderTime: "2:05 PM",
      specialNote: "Food allergies - gluten free",
      waiter: "Sofia Garcia",
    },
    {
      number: 4,
      guests: 5,
      status: "served",
      orderTime: "1:45 PM",
      waiter: "Sofia Garcia",
    },
    {
      number: 5,
      guests: 2,
      status: "ready-payment",
      orderTime: "1:30 PM",
      waiter: "Sofia Garcia",
    },
  ]);

  const updateTableStatus = (tableNumber: number, newStatus: Table["status"]) => {
    setTables(
      tables.map((table) =>
        table.number === tableNumber
          ? { ...table, status: newStatus }
          : table
      )
    );
  };

  const getTableColor = (status: Table["status"]): string => {
    switch (status) {
      case "empty":
        return "from-gray-500/20 to-gray-500/5 border-gray-500/30";
      case "seated":
        return "from-blue-500/20 to-blue-500/5 border-blue-500/30";
      case "waiting":
        return "from-yellow-500/20 to-yellow-500/5 border-yellow-500/30";
      case "served":
        return "from-purple-500/20 to-purple-500/5 border-purple-500/30";
      case "ready-payment":
        return "from-red-500/20 to-red-500/5 border-red-500/30";
    }
  };

  const getStatusLabel = (status: Table["status"]): string => {
    const labels: Record<Table["status"], string> = {
      empty: "Empty",
      seated: "Seated",
      waiting: "Waiting for Food",
      served: "Eating",
      "ready-payment": "Ready for Payment",
    };
    return labels[status];
  };

  const getStatusActions = (status: Table["status"]): string[] => {
    const actions: Record<Table["status"], string[]> = {
      empty: ["Seat Guests"],
      seated: ["Submit Order"],
      waiting: ["Inform Ready"],
      served: ["Ready for Payment"],
      "ready-payment": ["Serve Payment"],
    };
    return actions[status];
  };

  const nextStatus: Record<Table["status"], Table["status"]> = {
    empty: "seated",
    seated: "waiting",
    waiting: "served",
    served: "ready-payment",
    "ready-payment": "empty",
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  };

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
                <Utensils size={32} className="text-primary" />
                <div>
                  <h1 className="text-4xl font-serif font-bold">
                    Service Station
                  </h1>
                  <p className="text-muted-foreground">
                    Sofia Garcia - Floor Manager
                  </p>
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

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8"
          >
            {[
              { label: "Empty", count: tables.filter((t) => t.status === "empty").length },
              { label: "Seated", count: tables.filter((t) => t.status === "seated").length },
              { label: "Waiting", count: tables.filter((t) => t.status === "waiting").length },
              { label: "Eating", count: tables.filter((t) => t.status === "served").length },
              {
                label: "Payment",
                count: tables.filter((t) => t.status === "ready-payment").length,
              },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-card border border-border rounded-lg p-4 text-center"
              >
                <p className="text-2xl font-serif font-bold text-primary mb-1">
                  {stat.count}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Tables Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
          >
            {tables.map((table) => (
              <motion.div
                key={table.number}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className={`bg-gradient-to-br ${getTableColor(table.status)} border rounded-lg p-6`}
              >
                {/* Table Number */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <MapPin size={20} className="text-primary" />
                    <div>
                      <h3 className="font-serif font-bold text-lg text-foreground">
                        Table {table.number}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {table.guests} {table.guests === 1 ? "guest" : "guests"}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-primary/30 text-primary rounded-full text-xs font-semibold">
                    {getStatusLabel(table.status)}
                  </span>
                </div>

                {/* Order Time */}
                {table.orderTime && (
                  <div className="mb-3 pb-3 border-b border-border/50">
                    <p className="text-xs text-muted-foreground">
                      Seated at {table.orderTime}
                    </p>
                  </div>
                )}

                {/* Special Notes */}
                {table.specialNote && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded flex gap-2"
                  >
                    <AlertCircle size={16} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-300">{table.specialNote}</p>
                  </motion.div>
                )}

                {/* Actions */}
                <div className="space-y-2 pt-3 border-t border-border/50">
                  {getStatusActions(table.status).map((action, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() =>
                        updateTableStatus(table.number, nextStatus[table.status])
                      }
                      className="w-full py-2 bg-primary text-primary-foreground rounded font-semibold hover:bg-primary/90 transition-colors text-sm"
                    >
                      {action}
                    </motion.button>
                  ))}

                  {table.status === "ready-payment" && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => updateTableStatus(table.number, "empty")}
                      className="w-full py-2 bg-green-500/20 text-green-400 rounded font-semibold hover:bg-green-500/30 transition-colors text-sm"
                    >
                      Clear Table
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Helper Tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-primary/5 border border-primary/20 rounded-lg p-6"
          >
            <div className="flex gap-4">
              <Bell size={24} className="text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Service Tips</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>✓ Always check special notes before serving</li>
                  <li>✓ Ensure proper water and bread refills</li>
                  <li>✓ Present bill promptly when table is ready</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
