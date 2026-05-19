import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "CONTACT",
      items: [
        { icon: Phone, label: "+1 (555) 123-4567", href: "tel:+15551234567" },
        {
          icon: Mail,
          label: "hello@ettalebyplates.com",
          href: "mailto:hello@ettalebyplates.com",
        },
        {
          icon: MapPin,
          label: "Benguerir, Morocco",
          href: "#",
        },
      ],
    },
    {
      title: "HOURS",
      items: [
        { label: "Mon - Thu: 11:00 AM - 11:00 PM" },
        { label: "Fri - Sat: 11:00 AM - 1:00 AM" },
        { label: "Sunday: 4:00 PM - 10:00 PM" },
      ],
    },
    {
      title: "QUICK LINKS",
      items: [
        { label: "Menu", href: "/menu" },
        { label: "Reservations", href: "/reservation" },
        { label: "Reviews", href: "/reviews" },
        { label: "Privacy Policy", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    { Icon: Instagram, href: "#", label: "Instagram" },
    { Icon: Facebook, href: "#", label: "Facebook" },
    { Icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 pb-12 border-b border-border"
        >
          <h3 className="text-2xl font-serif font-bold mb-4">
            Get Exclusive Offers
          </h3>
          <form className="flex gap-2 max-w-md">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold"
            >
              Subscribe
            </motion.button>
          </form>
        </motion.div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-serif font-bold mb-4">
              <span className="text-primary">ETTALEBY</span> PLATES
            </h4>
            <p className="text-sm text-muted-foreground mb-6">
              Experience the finest culinary artistry in Benguerir. Luxury
              dining redefined.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                  aria-label={label}
                >
                  <Icon size={18} className="text-primary" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Sections */}
          {footerSections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + idx * 0.05 }}
            >
              <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.items.map((item, i) => {
                  const Icon = "icon" in item ? item.icon : null;
                  return (
                    <li key={i}>
                      {Icon && item.href ? (
                        <a
                          href={item.href}
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Icon size={16} />
                          <span>{item.label}</span>
                        </a>
                      ) : (
                        <span className="text-sm text-muted-foreground flex items-center gap-2">
                          {Icon && <Icon size={16} />}
                          {item.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground"
        >
          <p>
            &copy; {currentYear} ETTALEBY PLATES. All rights reserved. Luxury
            Fine Dining.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
