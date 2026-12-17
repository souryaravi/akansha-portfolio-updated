import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import portraitImg from "@/assets/portrait-bw.png";

const ease = [0.22, 1, 0.36, 1] as const;

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="px-6 md:px-16 lg:px-24 py-24 md:py-32"
      ref={ref}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">
            Get in Touch
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight mb-4">
            Let's Connect Together
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Left - Portrait + Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col items-center lg:items-start gap-6"
          >
            <div className="relative">
              <motion.div
                className="w-40 h-40 md:w-48 md:h-48 rounded-3xl overflow-hidden shadow-lg"
                style={{ transform: "rotate(-3deg)" }}
                whileHover={{ rotate: 0, scale: 1.03 }}
                transition={{ duration: 0.4, ease }}
              >
                <img
                  src={portraitImg}
                  alt="Akanksha Soni"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-accent flex items-center justify-center shadow-md"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles size={16} className="text-foreground" />
              </motion.div>
            </div>

            <div className="text-center lg:text-left">
              <h3 className="font-serif text-2xl font-medium mb-2">Akanksha Soni</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                UI/UX Designer crafting meaningful digital experiences with empathy and precision.
              </p>
            </div>

            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a
                href="mailto:akanksha06soni@gmail.com"
                className="relative group text-foreground"
              >
                akanksha06soni@gmail.com
                <span className="absolute bottom-0 left-0 h-[1px] bg-foreground w-0 group-hover:w-full transition-all duration-500 premium-ease" />
              </a>
              <p>Based in India 🇮🇳</p>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="card-warm p-8 md:p-10 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Your Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Name"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm
                    placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30
                    transition-all duration-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email Address</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="Email"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm
                    placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30
                    transition-all duration-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about your project or just say hi..."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm
                    placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30
                    transition-all duration-300 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium
                  flex items-center justify-center gap-2 transition-all duration-300 premium-ease
                  hover:shadow-lg cursor-pointer"
              >
                {submitted ? (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    ✨ Message Sent!
                  </motion.span>
                ) : (
                  <>
                    Send Message
                    <Send size={15} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
