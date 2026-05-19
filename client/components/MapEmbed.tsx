import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

interface MapEmbedProps {
  title?: string;
  showTitle?: boolean;
  height?: string;
}

export default function MapEmbed({
  title = "Location",
  showTitle = true,
  height = "400px",
}: MapEmbedProps) {
  // Benguerir, Morocco coordinates
  const latitude = 32.2588;
  const longitude = -7.5898;
  const zoom = 15;

  // Google Maps embed URL
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3353.447893451794!2d-7.589800!3d32.258800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd7f5d5d5d5d5d5d5%3A0x0!2sETTALEBY%20PLATES!5e0!3m2!1sen!2sma!4v1234567890`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-100px" }}
      className="w-full"
    >
      {showTitle && (
        <div className="flex items-center gap-3 mb-4">
          <MapPin size={24} className="text-primary" />
          <h3 className="text-2xl font-serif font-bold">{title}</h3>
        </div>
      )}

      <div className="relative rounded-lg overflow-hidden border border-border">
        {/* Google Maps Iframe */}
        <iframe
          src={mapUrl}
          width="100%"
          height={height}
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="ETTALEBY PLATES Location on Google Maps"
          className="w-full"
        ></iframe>
      </div>

      {/* Location Info */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Address</p>
          <p className="font-semibold text-foreground">
            Benguerir, Morocco
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Latitude: {latitude.toFixed(4)}
          </p>
          <p className="text-xs text-muted-foreground">
            Longitude: {longitude.toFixed(4)}
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-sm text-muted-foreground mb-1">Get Directions</p>
          <a
            href={`https://www.google.com/maps?q=${latitude},${longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold hover:text-primary/80 transition-colors inline-flex items-center gap-2"
          >
            Open in Google Maps →
          </a>
          <p className="text-xs text-muted-foreground mt-2">
            Click to get real-time directions
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
