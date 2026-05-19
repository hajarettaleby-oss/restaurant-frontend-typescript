import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  Users,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
} from "lucide-react";
import Layout from "@/components/Layout";
import MapEmbed from "@/components/MapEmbed";

interface ReservationForm {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  specialRequests: string;
}

export default function Reservation() {
  const [formData, setFormData] = useState<ReservationForm>({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    occasion: "",
    specialRequests: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.fullName) newErrors.fullName = "Full name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          date: "",
          time: "",
          guests: 2,
          occasion: "",
          specialRequests: "",
        });
        setSubmitted(false);
      }, 3000);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  const timeSlots = [
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
    "9:30 PM",
    "10:00 PM",
  ];

  const occasions = [
    "Regular Dining",
    "Birthday Celebration",
    "Anniversary",
    "Business Meeting",
    "Special Date",
    "Family Gathering",
    "Other",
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
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-block text-primary text-4xl mb-4">✦</div>
            <h1 className="text-5xl font-serif font-bold mb-4">
              Reserve Your Table
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience fine dining at ETTALEBY PLATES. Secure your table and
              let us prepare an unforgettable evening
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"
              >
                {/* Main Form */}
                <div className="lg:col-span-2">
                  <motion.form
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    onSubmit={handleSubmit}
                    className="bg-card border border-border rounded-lg p-8 space-y-6"
                  >
                    {/* Personal Information */}
                    <motion.div variants={itemVariants}>
                      <h3 className="text-xl font-serif font-bold mb-4">
                        Your Information
                      </h3>
                      <div className="space-y-4">
                        {/* Full Name */}
                        <div>
                          <label className="text-sm font-semibold text-foreground mb-2 block">
                            Full Name
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className={`w-full px-4 py-3 bg-background border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none transition-all ${
                              errors.fullName
                                ? "border-red-500 focus:border-red-500"
                                : "border-border focus:border-primary"
                            }`}
                          />
                          {errors.fullName && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-sm text-red-500 mt-1"
                            >
                              {errors.fullName}
                            </motion.p>
                          )}
                        </div>

                        {/* Email and Phone */}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-semibold text-foreground mb-2 block">
                              Email
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="you@example.com"
                              className={`w-full px-4 py-3 bg-background border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none transition-all ${
                                errors.email
                                  ? "border-red-500 focus:border-red-500"
                                  : "border-border focus:border-primary"
                              }`}
                            />
                            {errors.email && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-sm text-red-500 mt-1"
                              >
                                {errors.email}
                              </motion.p>
                            )}
                          </div>

                          <div>
                            <label className="text-sm font-semibold text-foreground mb-2 block">
                              Phone
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="+1 (555) 123-4567"
                              className={`w-full px-4 py-3 bg-background border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none transition-all ${
                                errors.phone
                                  ? "border-red-500 focus:border-red-500"
                                  : "border-border focus:border-primary"
                              }`}
                            />
                            {errors.phone && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-sm text-red-500 mt-1"
                              >
                                {errors.phone}
                              </motion.p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Reservation Details */}
                    <motion.div
                      variants={itemVariants}
                      className="pt-6 border-t border-border"
                    >
                      <h3 className="text-xl font-serif font-bold mb-4">
                        Reservation Details
                      </h3>
                      <div className="space-y-4">
                        {/* Date */}
                        <div>
                          <label className="text-sm font-semibold text-foreground mb-2 block flex items-center gap-2">
                            <Calendar size={16} className="text-primary" />
                            Select Date
                          </label>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            min={getMinDate()}
                            className={`w-full px-4 py-3 bg-background border rounded-lg text-foreground focus:outline-none transition-all ${
                              errors.date
                                ? "border-red-500 focus:border-red-500"
                                : "border-border focus:border-primary"
                            }`}
                          />
                          {errors.date && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-sm text-red-500 mt-1"
                            >
                              {errors.date}
                            </motion.p>
                          )}
                        </div>

                        {/* Time and Guests */}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-semibold text-foreground mb-2 block flex items-center gap-2">
                              <Clock size={16} className="text-primary" />
                              Select Time
                            </label>
                            <select
                              name="time"
                              value={formData.time}
                              onChange={handleChange}
                              className={`w-full px-4 py-3 bg-background border rounded-lg text-foreground focus:outline-none transition-all ${
                                errors.time
                                  ? "border-red-500 focus:border-red-500"
                                  : "border-border focus:border-primary"
                              }`}
                            >
                              <option value="">Choose a time</option>
                              {timeSlots.map((slot) => (
                                <option key={slot} value={slot}>
                                  {slot}
                                </option>
                              ))}
                            </select>
                            {errors.time && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-sm text-red-500 mt-1"
                              >
                                {errors.time}
                              </motion.p>
                            )}
                          </div>

                          <div>
                            <label className="text-sm font-semibold text-foreground mb-2 block flex items-center gap-2">
                              <Users size={16} className="text-primary" />
                              Number of Guests
                            </label>
                            <select
                              name="guests"
                              value={formData.guests}
                              onChange={handleChange}
                              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                                <option key={num} value={num}>
                                  {num} {num === 1 ? "Guest" : "Guests"}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Occasion */}
                        <div>
                          <label className="text-sm font-semibold text-foreground mb-2 block">
                            Occasion (Optional)
                          </label>
                          <select
                            name="occasion"
                            value={formData.occasion}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
                          >
                            <option value="">Select an occasion</option>
                            {occasions.map((occ) => (
                              <option key={occ} value={occ}>
                                {occ}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </motion.div>

                    {/* Special Requests */}
                    <motion.div
                      variants={itemVariants}
                      className="pt-6 border-t border-border"
                    >
                      <label className="text-sm font-semibold text-foreground mb-2 block">
                        Special Requests (Optional)
                      </label>
                      <textarea
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleChange}
                        placeholder="Allergies, dietary restrictions, special arrangements..."
                        rows={4}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                      ></textarea>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.button
                      variants={itemVariants}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all text-lg"
                    >
                      Confirm Reservation
                    </motion.button>
                  </motion.form>
                </div>

                {/* Info Sidebar */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="space-y-6"
                >
                  {/* Hours */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <h4 className="font-serif font-bold text-lg mb-4">
                      Hours
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="text-muted-foreground">
                          Mon - Thu:
                        </span>{" "}
                        <span className="text-foreground font-semibold">
                          11 AM - 11 PM
                        </span>
                      </p>
                      <p>
                        <span className="text-muted-foreground">Fri - Sat:</span>{" "}
                        <span className="text-foreground font-semibold">
                          11 AM - 1 AM
                        </span>
                      </p>
                      <p>
                        <span className="text-muted-foreground">Sunday:</span>{" "}
                        <span className="text-foreground font-semibold">
                          4 PM - 10 PM
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Location */}
                  <MapEmbed height="300px" title="Find Us" />

                  {/* Contact */}
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                    <h4 className="font-serif font-bold text-lg mb-4">
                      Need Help?
                    </h4>
                    <div className="space-y-3 text-sm">
                      <a
                        href="tel:+15551234567"
                        className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                      >
                        <Phone size={16} />
                        <span>+1 (555) 123-4567</span>
                      </a>
                      <a
                        href="mailto:reservations@ettalebyplates.com"
                        className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                      >
                        <Mail size={16} />
                        <span>reservations@ettalebyplates.com</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl mx-auto"
              >
                <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/30 rounded-lg p-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                    className="mb-6"
                  >
                    <CheckCircle
                      size={80}
                      className="text-green-400 mx-auto mb-6"
                    />
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl font-serif font-bold text-foreground mb-4"
                  >
                    Reservation Confirmed!
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg text-muted-foreground mb-8"
                  >
                    Thank you, {formData.fullName}! Your reservation has been
                    confirmed.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-card border border-border rounded-lg p-6 mb-8 space-y-3 text-left max-w-md mx-auto"
                  >
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-semibold text-foreground">
                        {formData.date}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-semibold text-foreground">
                        {formData.time}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Party Size:</span>
                      <span className="font-semibold text-foreground">
                        {formData.guests} {formData.guests === 1 ? "guest" : "guests"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email:</span>
                      <span className="font-semibold text-foreground">
                        {formData.email}
                      </span>
                    </div>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-sm text-muted-foreground"
                  >
                    A confirmation email has been sent to {formData.email}
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
