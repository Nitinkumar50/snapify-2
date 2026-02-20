import { motion } from "framer-motion";
import { Heart, Share2, Zap, Users, ImageIcon, Shield } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Experience Over Transaction",
    description: "A dedicated space for fun and social interaction, encouraging younger crowds to gather and stay longer.",
  },
  {
    icon: Share2,
    title: "Organic Marketing",
    description: "Every photo strip printed and shared is free, organic marketing on platforms like Instagram and Snapchat.",
  },
  {
    icon: Users,
    title: "High Engagement",
    description: "Two strips of four photos — one for you, one for a friend. Designed to be shared and cherished.",
  },
  {
    icon: Zap,
    title: "24/7 Revenue",
    description: "Self-sustaining unit that operates around the clock, maximizing return on a compact footprint.",
  },
  {
    icon: ImageIcon,
    title: "Premium Aesthetic",
    description: "Striking red design with backlit branding that complements and elevates any mall's design standards.",
  },
  {
    icon: Shield,
    title: "Minimal Maintenance",
    description: "Self-contained unit. Our dedicated team handles all installation, restocking, and maintenance needs.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 md:py-32 bg-gradient-dark relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Why Snapify</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-4">
            More Than a <span className="text-gradient-snapify">Photobooth</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Snapify is a memory-making machine that drives foot traffic, boosts engagement, and creates shareable moments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:glow-red-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
