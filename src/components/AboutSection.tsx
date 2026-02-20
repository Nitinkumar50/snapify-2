import { motion } from "framer-motion";
import boothImage2 from "@/assets/snapify-booth-2.jpg";

const stats = [
  { value: "24/7", label: "Always On" },
  { value: "24 sqft", label: "Small Footprint" },
  { value: "Gen Z", label: "Target Audience" },
  { value: "2 Strips", label: "Per Session" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-dark relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">About Snapify</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-6">
                By <span className="text-gradient-snapify">SillySquads</span> LLP
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Founded by Taruna, Snapify is a next-generation, high-design photobooth concept
                engineered to capture the attention and spending power of the Gen Z market.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-10">
                Our sleek, modern booth allows customers to pause their shopping trip and create tangible
                memories that are immediately shareable online and kept as physical keepsakes.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="text-center p-4 rounded-xl bg-card border border-border"
                >
                  <div className="text-2xl font-display font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden glow-red">
              <img
                src={boothImage2}
                alt="Snapify booth in mall setting"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
