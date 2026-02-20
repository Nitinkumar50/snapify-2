import { motion } from "framer-motion";
import boothImage from "@/assets/snapify-booth.jpg";

const steps = [
  { number: "01", title: "Step Inside", description: "Find a Snapify booth at your local mall and step into the sleek red booth." },
  { number: "02", title: "Strike a Pose", description: "Choose your filters, strike your best poses, and let our AI-powered camera do the magic." },
  { number: "03", title: "Print & Share", description: "Get two strips of four photos each — one for you, one for your bestie. Share instantly on socials!" },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden glow-red">
              <img
                src={boothImage}
                alt="Snapify photobooth in a mall"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-gradient-snapify opacity-20 blur-2xl" />
          </motion.div>

          {/* Steps */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">How It Works</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 mb-12">
                Three Steps to <span className="text-gradient-snapify">Fun</span>
              </h2>
            </motion.div>

            <div className="space-y-10">
              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-snapify flex items-center justify-center">
                    <span className="text-primary-foreground font-display font-bold text-lg">{step.number}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
