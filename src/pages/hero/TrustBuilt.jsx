import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const TICK = 100;

const DURATIONS = {
  outdated: 10000, // 10 seconds
  modern: 3000,    // 3 seconds
};


const SIGNALS = [
  { title: "Your Website", body: "Outdated, slow or confusing — visitors assume the same about your business." },
  { title: "Your Brand", body: "Inconsistent branding makes even great businesses look unprofessional." },
  { title: "Your Online Presence", body: "Reviews, Google and social media work together to build confidence." },
];


function WebsitePreview({ mode }) {


  const [stage, setStage] = useState(0);

 const showLossPopup =
    mode === "outdated" && stage >= 3;
  const TIMINGS = {
    outdated: {
      arrive: 500,      // visitor arrives
      waiting: 4000,     // starts waiting
      leave: 8000,       // leaves after 8 sec
    },

    modern: {
      arrive: 500,      // visitor arrives
      decision: 3000,    // reaches decision
      load: 2000,        // website loads
      explore: 3000,     // exploring
    }
  };


  useEffect(() => {

    setStage(0);

    let timers = [];


    if (mode === "outdated") {


      timers = [

        // 👤 visitor arrives
        setTimeout(() => {
          setStage(1);
        }, TIMINGS.outdated.arrive),


        // ⏳ still loading
        setTimeout(() => {
          setStage(2);
        }, TIMINGS.outdated.waiting),


        // ✕ leaves
        setTimeout(() => {
          setStage(3);
        }, TIMINGS.outdated.leave),


      ];


    }

    else {


      timers = [


        // 👤 visitor arrives
        setTimeout(() => {
          setStage(1);
        }, TIMINGS.modern.arrive),



        // ⏳ decision
        setTimeout(() => {
          setStage(2);
        }, TIMINGS.modern.decision),



        // 🌐 website appears
        setTimeout(() => {
          setStage(3);
        }, TIMINGS.modern.load),



        // ✓ exploring
        setTimeout(() => {
          setStage(4);
        }, TIMINGS.modern.explore),


      ];


    }


    return () => {
      timers.forEach(clearTimeout);
    };


  }, [mode]);

  const websiteLoaded =
    mode === "modern" && stage >= 3;


  const exploring =
    mode === "modern" && stage >= 4;


  const left =
    mode === "outdated" && stage >= 3;



  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 30
      }}

      whileInView={{
        opacity: 1,
        y: 0
      }}

      viewport={{
        once: true
      }}

      className="
mx-auto
mt-14
max-w-lg
"


    >



      {/* Browser */}

      <div className="
overflow-hidden
rounded-3xl
border
border-slate-200
bg-white
shadow-[0_30px_90px_rgba(0,0,0,.12)]
">


        {/* browser bar */}

        <div className="
flex
items-center
gap-2
border-b
border-slate-200
bg-slate-50
px-5
py-3
">


          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-400" />


          <div className="
ml-3
flex-1
rounded-full
border
border-slate-200
bg-white
px-4
py-1
text-xs
text-slate-400
">


            {
              websiteLoaded
                ?
                "yourbusiness.com/home"
                :
                "yourbusiness.com"
            }


          </div>


          {
            websiteLoaded && (

              <span className="
rounded-full
bg-green-50
px-2
py-1
text-[10px]
font-bold
text-green-600
">
                LIVE
              </span>

            )

          }


        </div>





        {/* browser content */}


        <div className="
h-[380px]
p-8
">


          <AnimatePresence mode="wait">


            {

              websiteLoaded ? (


                <motion.div

                  key="website"

                  initial={{
                    opacity: 0,
                    y: 25,
                    filter: "blur(10px)"
                  }}

                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)"
                  }}

                  transition={{
                    duration: .8
                  }}

                >



                  {/* mini website */}


                  <div className="
flex
items-center
justify-between
">


                    <div className="
flex
items-center
gap-2
">

                      <div className="
h-7
w-7
rounded-lg
bg-blue-600
"/>


                      <span className="
text-sm
font-bold
text-slate-900
">
                        GrowthForge
                      </span>


                    </div>


                    <div className="
flex
gap-3
text-[10px]
text-slate-400
">
                      Services
                      Pricing
                      Contact
                    </div>


                  </div>





                  <div className="mt-10">


                    <span className="
rounded-full
bg-blue-50
px-3
py-1
text-[10px]
font-bold
text-blue-600
">
                      Trusted website
                    </span>



                    <h3 className="
mt-5
text-2xl
font-bold
leading-tight
text-slate-900
">

                      Turn Visitors
                      <br />
                      Into Customers

                    </h3>



                    <p className="
mt-3
text-xs
leading-5
text-slate-500
">

                      A website designed to build trust
                      and generate enquiries.

                    </p>



                    <button className="
mt-6
rounded-full
bg-blue-600
px-5
py-2
text-xs
font-bold
text-white
">

                      Book Free Call

                    </button>



                  </div>





                  <div className="
mt-10
grid
grid-cols-3
gap-3
">


                    {
                      [
                        "3.2x",
                        "24/7",
                        "98%"
                      ].map((x) => (


                        <div

                          key={x}

                          className="
rounded-xl
border
border-slate-100
p-3
"

                        >


                          <p className="
text-lg
font-bold
text-slate-900
">
                            {x}
                          </p>


                          <p className="
text-[10px]
text-slate-400
">
                            Growth
                          </p>


                        </div>


                      ))

                    }


                  </div>



                </motion.div>


              )



                :


                <motion.div

                  key="loading"

                  initial={{
                    opacity: 0
                  }}

                  animate={{
                    opacity: 1
                  }}

                  className="
space-y-5
"

                >


                  <div className="
h-8
w-3/4
rounded-lg
bg-slate-100
animate-pulse
"/>


                  <div className="
h-3
w-full
rounded
bg-slate-100
animate-pulse
"/>


                  <div className="
h-3
w-5/6
rounded
bg-slate-100
animate-pulse
"/>


                  <div className="
h-32
rounded-2xl
bg-slate-100
animate-pulse
"/>


                </motion.div>




            }


          </AnimatePresence>


        </div>



        <AnimatePresence>

          {
            showLossPopup && (

              <motion.div

                initial={{
                  opacity: 0,
                  y: 20,
                  scale: .95
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}

                exit={{
                  opacity: 0,
                  y: 20
                }}

                transition={{
                  duration: .5,
                  ease: "easeOut"
                }}

                className="
absolute
inset-0
flex
items-center
justify-center
p-6
"

              >


                <div className="
w-full
rounded-3xl
border
border-red-200
bg-white
p-6
shadow-[0_30px_80px_rgba(239,68,68,.2)]
text-center
">


                  <div className="
mx-auto
flex
h-12
w-12
items-center
justify-center
rounded-full
bg-red-50
text-xl
">

                    ✕


                  </div>



                  <h3 className="
mt-4
text-lg
font-bold
text-slate-900
">

                    Website Never Loaded

                  </h3>



                  <p className="
mt-2
text-sm
leading-6
text-slate-500
">

                    A potential customer waited...
                    then left before seeing your business.

                  </p>



                  <div className="
mt-5
rounded-2xl
bg-red-50
px-4
py-3
">


                    <p className="
text-xs
font-semibold
uppercase
tracking-widest
text-red-500
">

                      Lost Opportunity

                    </p>


                    <p className="
mt-1
text-xl
font-bold
text-red-600
">

                      1 Customer Gone

                    </p>


                  </div>



                </div>


              </motion.div>

            )

          }

        </AnimatePresence>
      </div>







      {/* Visitor journey */}


      <div className="
mt-8
rounded-3xl
border
border-slate-200
bg-white
p-6
shadow-sm
">


        <p className="
text-sm
font-bold
text-slate-900
">
          Visitor Journey
        </p>



        <div className="
mt-6
grid
grid-cols-3
gap-4
text-center
">


          {
            [
              {
                icon: "👤",
                title: "Arrived",
                active: stage >= 1
              },


              {
                icon: "⏳",

                title:
                  mode === "outdated" && stage >= 2
                    ?
                    "Still loading"
                    :
                    stage >= 2
                      ?
                      "Decision"
                      :
                      "Waiting",

                active: stage >= 2
              },


              {
                icon:
                  exploring
                    ?
                    "✓"
                    :
                    left
                      ?
                      "✕"
                      :
                      "→",

                title:
                  exploring
                    ?
                    "Exploring"
                    :
                    left
                      ?
                      "Left"
                      :
                      "Outcome",

                active:
                  exploring || left

              }

            ].map(item => (


              <div key={item.title}>


                <div className={`
mx-auto
flex
h-10
w-10
items-center
justify-center
rounded-full

${item.active
                    ?
                    "bg-slate-900 text-white"
                    :
                    "bg-slate-100 text-slate-400"
                  }

`}>

                  {item.icon}

                </div>


                <p className="
mt-3
text-xs
font-bold
text-slate-800
">

                  {item.title}

                </p>


              </div>


            ))


          }


        </div>


      </div>



    </motion.div>


  );

}
export default function TrustBuilt() {
  const [mode, setMode] = useState("outdated"); // outdated | modern
  const [elapsed, setElapsed] = useState(0);
  const [verdictAt, setVerdictAt] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setElapsed((e) => {
        if (e >= DURATIONS[mode]) return e;
        return e + TICK;
      });
    }, TICK);
    return () => clearInterval(t);
  }, [mode, verdictAt]);

  useEffect(() => {
    if (elapsed < DURATIONS[mode]) return;
    const t = setTimeout(() => {
      setElapsed(0);
      setVerdictAt((v) => v + 1);
    }, 2200);
    return () => clearTimeout(t);
  }, [elapsed]);

  function switchMode(next) {
    setMode(next);
    setElapsed(0);
    setVerdictAt((v) => v + 1);
  }




  return (
    <section className="relative bg-white py-32 lg:py-44">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >

          <h2 className="mt-6 font-display text-5xl md:text-7xl font-bold leading-[1.05] text-slate-900 text-center">
            Trust Is Built Before
            <br />
            Anyone Contacts You.
          </h2>
          <p className="mt-8 max-w-2xl mx-auto text-xl leading-9 text-slate-600 text-center">
            People decide whether to trust you almost instantly.
            See it happen below.
          </p>

          {/* toggle */}
          <div className="mt-10 flex justify-center">
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-[#F5F6FA] p-1">
              <button
                onClick={() => switchMode("outdated")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${mode === "outdated" ? "bg-slate-900 text-white" : "text-slate-500"
                  }`}
              >
                Outdated Site
              </button>
              <button
                onClick={() => switchMode("modern")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${mode === "modern" ? "bg-accent text-white" : "text-slate-500"
                  }`}
              >
                Modern Site
              </button>
            </div>
          </div>

          {/* stopwatch + verdict */}
          <WebsitePreview mode={mode} />

          {/* what shapes the verdict */}
          <div className="mt-16 grid sm:grid-cols-3 gap-6">
            {SIGNALS.map((s, i) => (
              <motion.div
                key={s.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-slate-200 bg-[#FBFBFD] p-6"
              >
                <div className="h-1.5 w-8 rounded-full bg-accent" />
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {s.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}