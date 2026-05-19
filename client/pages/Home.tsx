import { motion } from "framer-motion";
import { Star, MapPin, ArrowRight, ChefHat, Users } from "lucide-react";
import Layout from "@/components/Layout";
import MapEmbed from "@/components/MapEmbed";

export default function Home() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Food Critic",
      text: "An unforgettable culinary experience. Every dish is a masterpiece.",
      rating: 5,
    },
    {
      name: "James Richardson",
      role: "Businessman",
      text: "The perfect venue for our important client meetings. Impeccable service.",
      rating: 5,
    },
    {
      name: "Emma Wilson",
      role: "Travel Blogger",
      text: "Worth the journey. ETTALEBY PLATES sets the standard for fine dining.",
      rating: 5,
    },
  ];

  const chefs = [
    {
      name: "Chef Ahmad Hassan",
      role: "Head Chef",
      bio: "20+ years of culinary excellence",
    },
    {
      name: "Chef Leila Benali",
      role: "Pastry Chef",
      bio: "Award-winning dessert artisan",
    },
    {
      name: "Chef Mohammed Rais",
      role: "Sous Chef",
      bio: "Master of traditional techniques",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with parallax effect */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2245%22 fill=%22none%22 stroke=%22%23d4af37%22 opacity=%220.05%22 stroke-width=%220.5%22/></svg>')] opacity-30"></div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-center max-w-4xl mx-auto px-4 z-10"
        >
          {/* Decorative top accent */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 flex justify-center"
          >
            <div className="text-primary text-4xl">✦</div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight"
          >
            Experience <span className="text-primary">Culinary</span> Excellence
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Discover the finest dining experience in Benguerir. Where tradition
            meets innovation in every carefully crafted dish.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all"
            >
              View Menu <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all"
            >
              Reserve Table
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-16 flex justify-center"
          >
            <div className="text-primary opacity-50">↓</div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants}>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-block text-primary text-3xl mb-4"
            >
              ✦
            </motion.div>
            <h2 className="text-4xl font-serif font-bold mb-6">
              Welcome to ETTALEBY PLATES
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              A sanctuary for those who appreciate the finest things in life.
              Our restaurant is more than just a place to eat—it's a destination
              where culinary artistry meets warm hospitality.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Each dish is meticulously crafted using the freshest ingredients,
              local traditions, and contemporary techniques. We believe in
              creating moments that linger long after the meal ends.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-all"
            >
              Learn Our Story
            </motion.button>
          </motion.div>

          {/* Right - Stats/Features */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { number: "15+", label: "Years of Excellence", icon: "🏆" },
              {
                number: "50+",
                label: "Signature Dishes",
                icon: "🍽️",
              },
              { number: "500+", label: "Happy Guests Daily", icon: "👥" },
              { number: "20+", label: "Award-Winning Chefs", icon: "👨‍🍳" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-6 bg-card border border-border rounded-lg text-center hover:border-primary transition-colors"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-2xl font-serif font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Chef Showcase Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-block text-primary text-3xl mb-4">✦</div>
            <h2 className="text-4xl font-serif font-bold mb-4">
              Meet Our Culinary Masters
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our team of world-class chefs bring decades of experience and
              passion to every plate.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {chefs.map((chef, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-background rounded-lg overflow-hidden border border-border hover:border-primary transition-all"
              >
                {/* Placeholder for chef image */}
                <div className="w-full h-64 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <ChefHat size={64} className="text-primary/30" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-1">
                    {chef.name}
                  </h3>
                  <p className="text-primary text-sm mb-3">{chef.role}</p>
                  <p className="text-muted-foreground text-sm">{chef.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block text-primary text-3xl mb-4">✦</div>
          <h2 className="text-4xl font-serif font-bold mb-4">
            What Our Guests Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from those who have experienced the magic of ETTALEBY PLATES.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-card border border-border rounded-lg p-8 hover:border-primary transition-all"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div>
                <h4 className="font-semibold text-foreground">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* VIP Highlight Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden"
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/5 -z-10"></div>

            <div className="p-12 md:p-16 text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                className="inline-block text-primary text-4xl mb-6"
              >
                👑
              </motion.div>

              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                Become a VIP Member
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Enjoy exclusive perks, priority reservations, and special
                tasting menus. Join our prestigious VIP circle.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
              >
                Join VIP Program
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reservation Preview Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block text-primary text-3xl mb-4">✦</div>
          <h2 className="text-4xl font-serif font-bold mb-4">
            Book Your Table
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the finest cuisine in an ambiance of timeless elegance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-card border border-border rounded-lg p-8 max-w-2xl mx-auto"
        >
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="col-span-2 px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
              />
              <input
                type="email"
                placeholder="Email"
                className="px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
              />
              <input
                type="date"
                className="px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
              />
              <input
                type="time"
                className="px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary"
              />
              <select className="px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary">
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5+ Guests</option>
              </select>
            </div>
            <textarea
              placeholder="Special Requests (Optional)"
              rows={4}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
            ></textarea>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
            >
              Reserve Now
            </motion.button>
          </form>
        </motion.div>
      </section>

      {/* Location Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-block text-primary text-3xl mb-4">✦</div>
            <h2 className="text-4xl font-serif font-bold mb-4">Visit Us</h2>
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              <MapPin size={20} className="text-primary" />
              Benguerir, Morocco
            </p>
          </motion.div>

          {/* Google Maps */}
          <MapEmbed showTitle={false} height="400px" />
        </div>
      </section>
    </Layout>
  );
}
