import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { ArrowRight } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  emoji?: string;
}

export default function PlaceholderPage({
  title,
  description,
  emoji = "✨",
}: PlaceholderPageProps) {
  return (
    <Layout>
      <section className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl mb-6"
          >
            {emoji}
          </motion.div>

          <h1 className="text-5xl font-serif font-bold mb-4">{title}</h1>

          <p className="text-lg text-muted-foreground mb-8">{description}</p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm text-muted-foreground mb-8"
          >
            This page is coming soon. Keep exploring for now!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="/"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all"
            >
              Back to Home <ArrowRight size={18} />
            </a>
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="mt-16 inline-block"
          >
            <div className="text-primary text-4xl">✦</div>
          </motion.div>
        </motion.div>
      </section>
    </Layout>
  );
}
