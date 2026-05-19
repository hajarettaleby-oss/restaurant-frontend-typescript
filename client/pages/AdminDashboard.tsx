import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Users,
  ShoppingCart,
  Clock,
  AlertCircle,
  ChefHat,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Edit2,
} from "lucide-react";
import Layout from "@/components/Layout";

type TabType = "overview" | "orders" | "employees" | "settings";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  const stats = [
    { label: "Total Orders", value: "1,284", icon: ShoppingCart, color: "from-blue-500/20 to-blue-500/5" },
    { label: "Revenue Today", value: "$8,450", icon: TrendingUp, color: "from-green-500/20 to-green-500/5" },
    { label: "Active Users", value: "564", icon: Users, color: "from-purple-500/20 to-purple-500/5" },
    { label: "Pending Orders", value: "23", icon: Clock, color: "from-yellow-500/20 to-yellow-500/5" },
  ];

  const recentOrders = [
    { id: "ORD-001", customer: "John Doe", amount: 285.5, status: "completed", time: "2 mins ago" },
    { id: "ORD-002", customer: "Jane Smith", amount: 156.0, status: "preparing", time: "15 mins ago" },
    { id: "ORD-003", customer: "Mike Johnson", amount: 425.0, status: "completed", time: "1 hour ago" },
    { id: "ORD-004", customer: "Emma Wilson", amount: 195.5, status: "preparing", time: "2 hours ago" },
  ];

  const employees = [
    { id: 1, name: "Chef Ahmad Hassan", role: "Head Chef", status: "Active" },
    { id: 2, name: "Leila Benali", role: "Pastry Chef", status: "Active" },
    { id: 3, name: "Mohammed Rais", role: "Sous Chef", status: "Off Duty" },
    { id: 4, name: "Sofia Garcia", role: "Waiter", status: "Active" },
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
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h1 className="text-4xl font-serif font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your restaurant operations</p>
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

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex gap-2 mb-8 border-b border-border pb-0 overflow-x-auto"
          >
            {[
              { id: "overview", label: "Overview", icon: BarChart3 },
              { id: "orders", label: "Orders", icon: ShoppingCart },
              { id: "employees", label: "Employees", icon: Users },
              { id: "settings", label: "Settings", icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon as any;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-6 py-3 font-semibold transition-all whitespace-nowrap border-b-2 ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Content */}
          {activeTab === "overview" && (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon as any;
                  return (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      whileHover={{ y: -5 }}
                      className={`bg-gradient-to-br ${stat.color} border border-border rounded-lg p-6`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">
                            {stat.label}
                          </p>
                          <h3 className="text-3xl font-serif font-bold text-foreground">
                            {stat.value}
                          </h3>
                        </div>
                        <div className="p-3 bg-primary/20 rounded-lg">
                          <Icon size={24} className="text-primary" />
                        </div>
                      </div>
                      <p className="text-xs text-green-400">
                        ↑ 12% from last week
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Revenue Chart Placeholder */}
              <motion.div
                variants={itemVariants}
                className="bg-card border border-border rounded-lg p-8"
              >
                <h3 className="text-xl font-serif font-bold mb-6">
                  Revenue Overview
                </h3>
                <div className="h-64 bg-gradient-to-b from-primary/5 to-primary/10 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 size={48} className="text-primary/30 mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      Recharts integration would go here
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Recent Orders */}
              <motion.div
                variants={itemVariants}
                className="bg-card border border-border rounded-lg p-8"
              >
                <h3 className="text-xl font-serif font-bold mb-6">
                  Recent Orders
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                          Order ID
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                          Customer
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                          Amount
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                          Status
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                          Time
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order, idx) => (
                        <motion.tr
                          key={order.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: idx * 0.05 }}
                          className="border-b border-border hover:bg-primary/5 transition-colors"
                        >
                          <td className="py-4 px-4 text-sm font-semibold text-foreground">
                            {order.id}
                          </td>
                          <td className="py-4 px-4 text-sm text-foreground">
                            {order.customer}
                          </td>
                          <td className="py-4 px-4 text-sm text-primary font-semibold">
                            ${order.amount.toFixed(2)}
                          </td>
                          <td className="py-4 px-4 text-sm">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                order.status === "completed"
                                  ? "bg-green-500/20 text-green-400"
                                  : "bg-yellow-500/20 text-yellow-400"
                              }`}
                            >
                              {order.status === "completed"
                                ? "Completed"
                                : "Preparing"}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-muted-foreground">
                            {order.time}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === "orders" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-card border border-border rounded-lg p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-serif font-bold">All Orders</h3>
                <input
                  type="search"
                  placeholder="Search orders..."
                  className="px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Order ID
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Customer
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Amount
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <motion.tr
                        key={order.id}
                        whileHover={{ backgroundColor: "var(--primary)" }}
                        className="border-b border-border hover:bg-primary/5 transition-colors"
                      >
                        <td className="py-4 px-4 text-sm font-semibold text-foreground">
                          {order.id}
                        </td>
                        <td className="py-4 px-4 text-sm text-foreground">
                          {order.customer}
                        </td>
                        <td className="py-4 px-4 text-sm text-primary font-semibold">
                          ${order.amount.toFixed(2)}
                        </td>
                        <td className="py-4 px-4">
                          <select className="px-3 py-1 text-xs rounded-full bg-background border border-border focus:outline-none focus:border-primary">
                            <option>Preparing</option>
                            <option>Ready</option>
                            <option>Served</option>
                            <option>Completed</option>
                          </select>
                        </td>
                        <td className="py-4 px-4 text-sm">
                          <div className="flex gap-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                            >
                              <Edit2 size={16} />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 text-red-400 hover:bg-red-500/10 rounded transition-colors"
                            >
                              <Trash2 size={16} />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === "employees" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-serif font-bold">Staff Management</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                  <Plus size={18} />
                  <span>Add Employee</span>
                </motion.button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {employees.map((emp) => (
                  <motion.div
                    key={emp.id}
                    whileHover={{ y: -5 }}
                    className="bg-card border border-border rounded-lg p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
                          <ChefHat size={24} className="text-primary/50" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {emp.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {emp.role}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          emp.status === "Active"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-gray-500/20 text-gray-400"
                        }`}
                      >
                        {emp.status}
                      </span>
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-border">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 px-3 py-2 text-xs border border-primary text-primary rounded hover:bg-primary/10 transition-colors"
                      >
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 px-3 py-2 text-xs border border-red-500 text-red-400 rounded hover:bg-red-500/10 transition-colors"
                      >
                        Remove
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl bg-card border border-border rounded-lg p-8"
            >
              <h3 className="text-xl font-serif font-bold mb-6">Settings</h3>

              <div className="space-y-6">
                {[
                  { label: "Restaurant Name", value: "ETTALEBY PLATES" },
                  { label: "Email", value: "admin@ettalebyplates.com" },
                  { label: "Phone", value: "+1 (555) 123-4567" },
                  { label: "Address", value: "Benguerir, Morocco" },
                ].map((setting, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <label className="text-sm font-semibold text-foreground mb-2 block">
                      {setting.label}
                    </label>
                    <input
                      type="text"
                      defaultValue={setting.value}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                    />
                  </motion.div>
                ))}

                <div className="pt-6 border-t border-border">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Save Changes
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
}
