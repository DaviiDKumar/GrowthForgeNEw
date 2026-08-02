import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const START_COUNT = 4;

export default function ProblemWebsite() {
  const [count, setCount] = useState(START_COUNT);
  const [phase, setPhase] = useState("landed"); // landed | bounced | reset

  useEffect(() => {
    if (phase !== "landed") return;
    if (count === 0) {
      const t = setTimeout(() => setPhase("bounced"), 200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCount((c) => c - 1), 850);
    return () => clearTimeout(t);
  }, [count, phase]);

  useEffect(() => {
    if (phase !== "bounced") return;
    const t = setTimeout(() => {
      setCount(START_COUNT);
      setPhase("landed");
    }, 1800);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <section className="relative bg-white py-32 lg:py-44">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className="
    max-w-7xl
   
    px-6
    flex
    flex-col-reverse
    lg:flex-row-reverse
    gap-12
    lg:gap-20
    items-center
    justify-between
  "
        >

          {/* Left */}
          <div className="w-full lg:w-1/2">

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="
      mx-auto
      
      overflow-hidden
      rounded-2xl
      border
      border-slate-200
      bg-white
      shadow-[0_25px_70px_rgba(16,24,40,0.08)]
    "
            >

              {/* browser chrome */}
              <div className="
      flex
      items-center
      gap-2
      border-b
      border-slate-200
      bg-[#FBFBFD]
      px-4
      py-3
    ">

                <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-300" />

                <span className="
        ml-2
        flex-1
        truncate
        rounded-full
        border
        border-slate-200
        bg-white
        px-3
        py-1
        font-mono
        text-[11px]
        text-slate-400
      ">
                  yourbusiness.in
                </span>

              </div>



              {/* body */}

              <div className="
      relative
      h-56
      overflow-hidden
      bg-white
      px-6
      py-5
    ">

                <div className="h-3 w-2/3 rounded bg-slate-100" />
                <div className="mt-3 h-2 w-full rounded bg-slate-100" />
                <div className="mt-2 h-2 w-5/6 rounded bg-slate-100" />
                <div className="mt-4 h-16 w-full rounded-lg bg-slate-100" />


                <div className="
        absolute
        right-4
        top-4
        flex
        flex-col
        items-center
      ">

                  <span className="
          font-mono
          text-[10px]
          uppercase
          tracking-widest
          text-slate-400
        ">
                    deciding
                  </span>


                  <span className="
          font-display
          text-2xl
          font-bold
          text-slate-700
        ">
                    {phase === "landed" ? `${count}s` : "0s"}
                  </span>

                </div>


                <AnimatePresence>

                  {phase === "landed" ? (

                    <motion.div
                      key="visitor"
                      initial={{
                        opacity: 0,
                        scale: .6
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1
                      }}
                      exit={{
                        opacity: 0
                      }}
                      className="
              absolute
              bottom-8
              left-8
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-accent/10
            "
                    >
                      <span className="
              h-3
              w-3
              rounded-full
              bg-accent
            "/>

                    </motion.div>

                  ) : (

                    <motion.div
                      key="bounced"
                      initial={{
                        opacity: 1,
                        x: 0
                      }}
                      animate={{
                        opacity: 0,
                        x: 260
                      }}
                      transition={{
                        duration: .6
                      }}
                      className="
              absolute
              bottom-8
              left-8
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-red-100
            "
                    >
                      <span className="
              h-3
              w-3
              rounded-full
              bg-red-400
            "/>

                    </motion.div>

                  )}

                </AnimatePresence>


              </div>


            </motion.div>




            {/* text */}

            <div className="
    mt-8
    space-y-5
  ">

              <p className="
      text-lg
      md:text-xl
      leading-8
      text-slate-600
    ">
                Your website isn&rsquo;t just a digital brochure.
                It&rsquo;s your first impression, your salesperson,
                and often your only chance to earn trust.
              </p>


              <p className="
      font-mono
      text-xs
      uppercase
      tracking-widest
      text-slate-500
    ">
                This happens on repeat, every day,
                without you seeing it.
              </p>


            </div>


          </div>


          {/* Right */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              className="text-center lg:text-left"
            >

              <h2 className="
    mt-6
    font-display
    text-5xl
    md:text-8xl
    font-bold
    leading-[1.05]
    tracking-tight
    text-slate-900
  ">
                People Visit
                <br />

                Your Website.

                <br />

                <span className="text-red-500">
                  Then They Leave.
                </span>
              </h2>





            </motion.div>
          </div>

        </div>

        {/* the bounce, looping */}


      </div>
    </section>
  );
}