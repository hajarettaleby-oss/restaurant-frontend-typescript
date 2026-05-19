import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Calendar,
  Heart,
  Settings,
  LogOut,
  Crown,
  Clock,
  MapPin,
  Mail,
  Phone,
  User,
} from "lucide-react";
import Layout from "@/components/Layout";

type TabType = "orders" | "reservations" | "favorites" | "profile";

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("orders");

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: "orders", label: "My Orders", icon: <ShoppingBag size={20} /> },
    { id: "reservations", label: "Reservations", icon: <Calendar size={20} /> },
    { id: "favorites", label: "Favorites", icon: <Heart size={20} /> },
    { id: "profile", label: "Profile", icon: <Settings size={20} /> },
  ];

  const orders = [
    {
      id: "ORD-001",
      date: "Dec 20, 2024",
      total: 285.5,
      status: "completed",
      items: ["Wagyu Beef Tenderloin (2x)", "Chocolate Soufflé (1x)"],
    },
    {
      id: "ORD-002",
      date: "Dec 15, 2024",
      total: 156.0,
      status: "completed",
      items: ["Dover Sole Meunière (1x)", "Raspberry Pavlova (1x)"],
    },
  ];

  const reservations = [
    {
      id: "RES-001",
      date: "Jan 15, 2025",
      time: "7:00 PM",
      guests: 4,
      status: "confirmed",
      notes: "Window table requested",
    },
    {
      id: "RES-002",
      date: "Jan 25, 2025",
      time: "8:30 PM",
      guests: 2,
      status: "pending",
      notes: "Anniversary celebration",
    },
  ];

  const favorites = [
    { name: "Wagyu Beef Tenderloin", price: 68 },
    { name: "Dover Sole Meunière", price: 52 },
    { name: "Chocolate Soufflé", price: 14 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <Layout>
      <div className="min-h-screen pt-12 px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-4xl font-serif font-bold">Your Dashboard</h1>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
              >
                <LogOut size={18} />
                <span>Log Out</span>
              </motion.button>
            </div>

            {/* VIP Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 w-fit mt-4"
            >
              <Crown size={20} className="text-primary animate-pulse" />
              <span className="text-primary font-semibold">VIP Member</span>
              <span className="text-xs text-muted-foreground ml-2">
                Enjoy exclusive perks and priority service
              </span>
            </motion.div>
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex gap-2 mb-8 border-b border-border pb-0 overflow-x-auto"
          >
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 font-semibold transition-all whitespace-nowrap border-b-2 ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Orders Tab */}
              {activeTab === "orders" && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-4"
                >
                  {orders.map((order, idx) => (
                    <motion.div
                      key={order.id}
                      variants={itemVariants}
                      whileHover={{ y: -5 }}
                      className="bg-card border border-border rounded-lg p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-serif font-bold text-lg text-foreground">
                            Order {order.id}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {order.date}
                          </p>
                        </div>
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: idx * 0.1 + 0.2 }}
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === "completed"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {order.status === "completed"
                            ? "Completed"
                            : "Preparing"}
                        </motion.span>
                      </div>

                      <div className="mb-4">
                        {order.items.map((item, i) => (
                          <p key={i} className="text-sm text-muted-foreground">
                            • {item}
                          </p>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="text-2xl font-serif font-bold text-primary">
                          ${order.total.toFixed(2)}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
                        >
                          Reorder
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Reservations Tab */}
              {activeTab === "reservations" && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-4"
                >
                  {reservations.map((res, idx) => (
                    <motion.div
                      key={res.id}
                      variants={itemVariants}
                      whileHover={{ y: -5 }}
                      className="bg-card border border-border rounded-lg p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-serif font-bold text-lg text-foreground">
                            {res.date} at {res.time}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {res.guests} {res.guests === 1 ? "guest" : "guests"}
                          </p>
                        </div>
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: idx * 0.1 + 0.2 }}
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            res.status === "confirmed"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-yellow-500/20 text-yellow-400"
                          }`}
                        >
                          {res.status === "confirmed"
                            ? "Confirmed"
                            : "Pending"}
                        </motion.span>
                      </div>

                      {res.notes && (
                        <p className="text-sm text-muted-foreground mb-4">
                          Note: {res.notes}
                        </p>
                      )}

                      <div className="flex gap-2 pt-4 border-t border-border">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
                        >
                          Modify
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 px-4 py-2 border border-red-500 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
                        >
                          Cancel
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Favorites Tab */}
              {activeTab === "favorites" && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {favorites.map((fav, idx) => (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      whileHover={{ y: -8 }}
                      className="bg-card border border-border rounded-lg p-6 flex flex-col items-center text-center"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg flex items-center justify-center mb-4">
                        <span className="text-2xl">🍽️</span>
                      </div>
                      <h3 className="font-serif font-bold text-lg mb-2">
                        {fav.name}
                      </h3>
                      <p className="text-2xl font-serif font-bold text-primary mb-4">
                        ${fav.price}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                      >
                        Order Again
                      </motion.button>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {/* Profile Tab */}
              {activeTab === "profile" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="max-w-2xl"
                >
                  <div className="bg-card border border-border rounded-lg p-8 space-y-6">
                    {/* Profile Header */}
                    <div className="flex items-center gap-6 pb-6 border-b border-border">
                      <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
                        <User size={40} className="text-primary/50" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-serif font-bold">
                          Sarah Mitchell
                        </h3>
                        <p className="text-muted-foreground">
                          Member since Jan 2024
                        </p>
                      </div>
                    </div>

                    {/* Profile Info */}
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-6"
                    >
                      {[
                        { icon: User, label: "Full Name", value: "Sarah Mitchell" },
                        {
                          icon: Mail,
                          label: "Email",
                          value: "sarah@example.com",
                        },
                        {
                          icon: Phone,
                          label: "Phone",
                          value: "+1 (555) 123-4567",
                        },
                        {
                          icon: MapPin,
                          label: "Address",
                          value: "New York, NY 10001",
                        },
                      ].map((field, idx) => {
                        const Icon = field.icon;
                        return (
                          <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="flex items-center gap-4 p-4 bg-background rounded-lg"
                          >
                            <Icon size={20} className="text-primary" />
                            <div className="flex-1">
                              <p className="text-sm text-muted-foreground">
                                {field.label}
                              </p>
                              <p className="text-foreground font-semibold">
                                {field.value}
                              </p>
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="px-3 py-1 text-xs border border-primary text-primary rounded hover:bg-primary/10 transition-colors"
                            >
                              Edit
                            </motion.button>
                          </motion.div>
                        );
                      })}
                    </motion.div>

                    {/* Actions */}
                    <div className="space-y-3 pt-6 border-t border-border">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-4 py-3 border border-border rounded-lg text-foreground hover:bg-primary/10 transition-colors"
                      >
                        Change Password
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-4 py-3 border border-red-500 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
                      >
                        Deactivate Account
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
