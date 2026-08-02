import { Search, Globe, Eye, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";

const STEPS = [
  {
    icon: Search,
    title: "They Search You",
    body:
      "Whether someone hears about you online or offline, their first step is usually searching your business.",
  },
  {
    icon: Globe,
    title: "They Check Everything",
    body:
      "Your website, Google profile, reviews and social media quickly shape their first impression.",
  },
  {
    icon: Eye,
    title: "They Decide",
    body:
      "Within seconds, people decide whether your business feels trustworthy enough to continue.",
  },
  {
    icon: PhoneCall,
    title: "They Contact You",
    body:
      "When trust is established, visitors become enquiries, calls and paying customers.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function TrustBuilt2() {
  return (
    <section className="relative py-28 bg-white">

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center"
        >

          <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-600">
            TRUST JOURNEY
          </span>

          <h2 className="mt-6 text-5xl font-bold leading-tight text-slate-900 md:text-6xl">
            Trust Is Built Before
            <br />
            Anyone Contacts You.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-500">
            Before someone calls, messages or requests a quote, they've already
            searched your business, compared you with others and formed an
            opinion online.
          </p>

        </motion.div>

        <div className="relative mt-24">

          <div className="absolute left-0 right-0 top-10 hidden h-[2px] bg-slate-200 lg:block" />

          <div className="grid gap-10 lg:grid-cols-4">

            {STEPS.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.12 }}
                  className="relative text-center"
                >

                  <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-slate-200 bg-white shadow-lg">

                    <Icon
                      size={34}
                      className="text-blue-600"
                    />

                  </div>

                  <div className="mt-8 rounded-3xl border border-slate-200 bg-[#FBFBFD] p-7">

                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
                      Step {index + 1}
                    </span>

                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-500">
                      {step.body}
                    </p>

                  </div>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}