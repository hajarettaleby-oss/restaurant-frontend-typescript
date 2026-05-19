import { motion } from "framer-motion";
import {
  ChefHat,
  Award,
  Users,
  Heart,
  Flame,
  Clock,
  Globe,
} from "lucide-react";
import Layout from "@/components/Layout";
import MapEmbed from "@/components/MapEmbed";

export default function About() {
  const timeline = [
    {
      year: "2009",
      title: "The Beginning",
      description:
        "Ahmad Hassan founded ETTALEBY PLATES with a vision to bring world-class fine dining to Benguerir.",
      icon: ChefHat,
    },
    {
      year: "2012",
      title: "Michelin Recognition",
      description:
        "Earned our first Michelin star for exceptional cuisine and impeccable service.",
      icon: Award,
    },
    {
      year: "2015",
      title: "Expansion",
      description:
        "Expanded the restaurant and added our acclaimed pastry division under Chef Leila.",
      icon: Users,
    },
    {
      year: "2018",
      title: "Two Michelin Stars",
      description:
        "Achieved two Michelin stars, cementing our place among the world's finest restaurants.",
      icon: Award,
    },
    {
      year: "2020",
      title: "Innovation Through Adversity",
      description:
        "Launched our private dining experiences and elevated online presence during challenging times.",
      icon: Heart,
    },
    {
      year: "2024",
      title: "Legacy Continues",
      description:
        "Serving as a destination for culinary excellence, attracting food enthusiasts worldwide.",
      icon: Flame,
    },
  ];

  const values = [
    {
      icon: Flame,
      title: "Culinary Excellence",
      description:
        "Every dish is crafted with meticulous attention to detail and premium ingredients.",
    },
    {
      icon: Heart,
      title: "Passion & Artistry",
      description:
        "Our chefs pour their hearts into every creation, treating cooking as an art form.",
    },
    {
      icon: Globe,
      title: "Global Inspiration",
      description:
        "We draw inspiration from world cuisines while respecting local traditions.",
    },
    {
      icon: Users,
      title: "Hospitality",
      description:
        "Creating memorable experiences for every guest is our ultimate goal.",
    },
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
            className="text-center mb-16"
          >
            <div className="inline-block text-primary text-4xl mb-4">✦</div>
            <h1 className="text-5xl font-serif font-bold mb-4">
              About ETTALEBY PLATES
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A journey of culinary excellence spanning over 15 years. Discover
              the story, the philosophy, and the passion behind our restaurant.
            </p>
          </motion.div>

          {/* Mission Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-20"
          >
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-12 text-center">
              <h2 className="text-3xl font-serif font-bold mb-6">Our Mission</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                To create extraordinary culinary experiences that celebrate
                tradition, innovation, and the finest ingredients. We believe
                that fine dining is not just about food—it's about creating
                memories, telling stories, and honoring the craft of cooking.
              </p>
            </div>
          </motion.section>

          {/* Timeline */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-20"
          >
            <h2 className="text-4xl font-serif font-bold text-center mb-16">
              Our Journey
            </h2>

            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary/20 -translate-x-1/2"></div>

              {/* Timeline Items */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="space-y-12"
              >
                {timeline.map((item, idx) => {
                  const Icon = item.icon;
                  const isEven = idx % 2 === 0;

                  return (
                    <motion.div
                      key={item.year}
                      variants={itemVariants}
                      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                        !isEven ? "lg:direction-rtl" : ""
                      }`}
                    >
                      {/* Content */}
                      <div
                        className={`${!isEven ? "lg:order-2" : "lg:order-1"}`}
                      >
                        <motion.div
                          whileHover={{ y: -5 }}
                          className="bg-card border border-border rounded-lg p-8"
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <Icon size={24} className="text-primary" />
                            <span className="text-sm font-semibold text-primary">
                              {item.year}
                            </span>
                          </div>
                          <h3 className="text-2xl font-serif font-bold mb-2">
                            {item.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {item.description}
                          </p>
                        </motion.div>
                      </div>

                      {/* Timeline Dot */}
                      <div
                        className={`hidden lg:flex justify-center items-center ${
                          !isEven ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                          className="w-4 h-4 bg-primary rounded-full border-4 border-background"
                        ></motion.div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.section>

          {/* Values Section */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-20"
          >
            <h2 className="text-4xl font-serif font-bold text-center mb-16">
              Our Values
            </h2>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {values.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    whileHover={{ y: -10 }}
                    className="bg-card border border-border rounded-lg p-8"
                  >
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                      <Icon size={32} className="text-primary" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold mb-3">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.section>

          {/* Team Section */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-20"
          >
            <h2 className="text-4xl font-serif font-bold text-center mb-16">
              Meet Our Team
            </h2>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                {
                  name: "Chef Ahmad Hassan",
                  role: "Founder & Head Chef",
                  bio: "With 25+ years of culinary experience across France, Italy, and Japan, Chef Ahmad brings world-class expertise to every dish.",
                  specialty: "Classical French Techniques",
                },
                {
                  name: "Chef Leila Benali",
                  role: "Pastry Chef & Co-founder",
                  bio: "An award-winning pastry artist with a passion for elevating desserts to an art form. Her creations are featured in prestigious culinary magazines.",
                  specialty: "Modern Pastry Arts",
                },
                {
                  name: "Chef Mohammed Rais",
                  role: "Sous Chef",
                  bio: "Mohammed brings precision and creativity to our kitchen, ensuring every plate meets our exacting standards. A master of traditional Moroccan techniques.",
                  specialty: "Local & International Fusion",
                },
              ].map((member, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="bg-card border border-border rounded-lg overflow-hidden"
                >
                  {/* Image Placeholder */}
                  <div className="w-full h-64 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    <ChefHat size={80} className="text-primary/20" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold mb-1">
                      {member.name}
                    </h3>
                    <p className="text-primary text-sm font-semibold mb-3">
                      {member.role}
                    </p>
                    <p className="text-muted-foreground text-sm mb-4">
                      {member.bio}
                    </p>
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          Specialty:
                        </span>{" "}
                        {member.specialty}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>

          {/* Stats Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-20"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: "15+", label: "Years of Excellence" },
                { number: "2⭐", label: "Michelin Stars" },
                { number: "500+", label: "Daily Guests" },
                { number: "50+", label: "Signature Dishes" },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-card border border-border rounded-lg p-6 text-center"
                >
                  <div className="text-3xl font-serif font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* CTA Section */}
          <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-12">
              <h2 className="text-3xl font-serif font-bold mb-4">
                Ready to Experience Excellence?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join us for an unforgettable evening of fine dining and discover
                why we're Benguerir's premier culinary destination.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/reservation"
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Reserve Your Table
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/menu"
                  className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
                >
                  View Our Menu
                </motion.a>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </Layout>
  );
}
