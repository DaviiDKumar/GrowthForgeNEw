import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ---------------- GOOGLE TIMELINE ---------------- */

const G = {
    QUERY: 0,

    LOADING: 1800,

    RESULT1: 2000,
    RESULT2: 3000,
    RESULT3: 4000,
    RESULT4: 5000,
    RESULT5: 6000,

    SCROLL: 7200,

    LOWER_RESULTS: 8500,

    YOUR_BUSINESS: 10000,

    FADE: 11500,

    CLICK: 13000,

    DONE: 14500,
};

/* ---------------- AI TIMELINE ---------------- */

const A = {
    QUERY: 400,

    THINKING: 1800,

    MESSAGE1: 3000,

    MESSAGE2: 4300,

    MESSAGE3: 5600,

    LIST1: 6800,
    LIST2: 7800,
    LIST3: 8800,

    SEARCH_YOU: 10000,

    ERASE: 11500,

    EXPLAIN: 13000,

    DONE: 14500,
};

const YOUR_NAME = "Your Business";

function useTimers(map, runId, keyToStep) {
    const [step, setStep] = useState(keyToStep[0]);
    const [done, setDone] = useState(false);

    useEffect(() => {
        setDone(false);
        const entries = Object.entries(map);
        const timers = entries
            .filter(([k]) => k !== "DONE")
            .map(([k, at]) => setTimeout(() => setStep(k), at));
        timers.push(
            setTimeout(() => {
                setStep("DONE");
                setDone(true);
            }, map.DONE)
        );
        return () => timers.forEach(clearTimeout);
    }, [runId]);

    return { step, done };
}

/* erases "Your Business" one character at a time */

const GOOGLE_LOADING = [
    "Searching local businesses...",
    "Checking Google Business Profiles...",
    "Scanning websites...",
    "Reading customer reviews...",
    "Comparing trust signals...",
    "Ranking the best results...",

];

function useTypeWriter(text, active) {
    const [value, setValue] = useState("");

    useEffect(() => {
        if (!active) {
            setValue("");
            return;
        }

        let i = 0;

        const timer = setInterval(() => {
            setValue(text.slice(0, i));
            i++;

            if (i > text.length) clearInterval(timer);
        }, 35);

        return () => clearInterval(timer);
    }, [text, active]);

    return value;
}


export default function TrustBuilt3() {
    const [runId, setRunId] = useState(0);
    const [loadingIndex, setLoadingIndex] = useState(0);



    const google = useTimers(
        G,
        runId,
        [
            "QUERY",
            "LOADING",
            "RESULTS",
            "YOUR_BUSINESS",
            "DONE"
        ]
    );

    const showResults =
        [
            "RESULT1",
            "RESULT2",
            "RESULT3",
            "RESULT4",
            "RESULT5",
            "SCROLL",
            "LOWER_RESULTS",
            "YOUR_BUSINESS",
            "FADE",
            "CLICK",
            "DONE",
        ].includes(google.step);

    const ai = useTimers(
        A,
        runId,
        [
            "QUERY",
            "THINKING",
            "MESSAGE",
            "RESULTS",
            "YOUR_BUSINESS",
            "DONE"
        ]
    );
    const GOOGLE_RESULTS = [
        {
            name: "Your Competitor Website 1",
            url: "yourcompetitorwebsite1.com",
            description:
                "Professional website with strong online presence and clear customer information.",
        },

        {
            name: "Your Competitor Website 2",
            url: "yourcompetitorwebsite2.com",
            description:
                "Trusted business website helping customers find services quickly.",
        },

        {
            name: "Your Competitor Website 3",
            url: "yourcompetitorwebsite3.com",
            description:
                "Established online presence with useful content and better visibility.",
        },
    ];



    const aiMessages = {
        MESSAGE1: "I found the most trusted providers based on visibility, reputation, and customer signals.",
        MESSAGE2: "These businesses appear higher because they have stronger online trust signals.",
        MESSAGE3: "Here are the providers customers are most likely to see:",
    };
    const bothDone = google.done && ai.done;

    const aiTyping = useTypeWriter(
        aiMessages[ai.step],
        ai.step.startsWith("MESSAGE")
    );

    const aiResults = [
        "Your Competitor Website 1 — strongest online presence",
        "Your Competitor Website 2 — trusted reputation",
        "Your Competitor Website 3 — better visibility",
    ];
    useEffect(() => {
        if (google.step !== "LOADING") {
            setLoadingIndex(0);
            return;
        }

        let i = 0;

        const interval = setInterval(() => {
            i++;

            if (i < GOOGLE_LOADING.length) {
                setLoadingIndex(i);
            } else {
                clearInterval(interval);
            }
        }, 400);

        return () => clearInterval(interval);

    }, [google.step, runId]);


    return (
        <section className="relative bg-white py-12 lg:py-12">
            <div className="max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center"
                >
                    
                    <h2 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] text-slate-900">
                        They Search Two Ways.
                        <br />
                        You{" "}
                        <span className="text-red-500">Disappear</span> Both Times.
                    </h2>
                    <p className="mt-6 text-lg text-slate-500">
                        Google. AI assistants. Same outcome without a plan.
                    </p>
                </motion.div>

                <div className="mt-16 grid gap-6 md:grid-cols-2">
                    {/* ---------------- GOOGLE PANEL ---------------- */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_25px_70px_rgba(16,24,40,0.08)]"
                    >
                        <div className="flex items-center gap-2 border-b border-slate-200 bg-[#FBFBFD] px-4 py-3">
                            <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                            <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
                            <span className="ml-2 flex-1 truncate rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] text-slate-400">
                                google.com/search?q=best+provider+near+me
                            </span>
                        </div>

                        <div className="min-h-[380px] p-6">
                            <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                                Google Search
                            </p>

                            <AnimatePresence mode="wait">
                                {(google.step === "QUERY") && (
                                    <motion.div
                                        key="q"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="mt-6 rounded-full border border-slate-300 px-4 py-2.5 font-mono text-sm text-slate-500"
                                    >
                                        best provider near me
                                        <span className="ml-0.5 inline-block h-[13px] w-[2px] translate-y-[2px] animate-pulse bg-slate-400" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            {[
                                "LOADING",
                            ].includes(google.step) && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5"
                                    >

                                        <p className="font-semibold text-slate-800">
                                            Searching Google...
                                        </p>
                                        <div className="mt-4 h-1 overflow-hidden rounded-full bg-slate-200">

                                            <motion.div
                                                initial={{ width: "0%" }}
                                                animate={{ width: "100%" }}
                                                transition={{
                                                    duration: 2.4,
                                                    ease: "linear",
                                                }}
                                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                                            />

                                        </div>
                                        <div className="mt-5 space-y-3">

                                            {GOOGLE_LOADING.slice(0, loadingIndex + 1).map((item, i) => (

                                                <motion.div
                                                    key={item}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{
                                                        duration: .35,
                                                    }}
                                                    className="flex items-center gap-3"
                                                >

                                                    <motion.div
                                                        animate={{
                                                            scale: [1, 1.3, 1],
                                                        }}
                                                        transition={{
                                                            repeat: Infinity,
                                                            duration: 1.2,
                                                        }}
                                                        className="h-2.5 w-2.5 rounded-full bg-blue-500"
                                                    />

                                                    <span className="text-sm text-slate-600">

                                                        {item}

                                                    </span>

                                                </motion.div>

                                            ))}

                                        </div>

                                    </motion.div>

                                )}



                            {showResults && (
                                <motion.div
                                    className="mt-5 space-y-4"
                                    initial="hidden"
                                    animate="show"
                                    variants={{
                                        hidden: {},
                                        show: {
                                            transition: {
                                                staggerChildren: 0.18,
                                            },
                                        },
                                    }}
                                >

                                    {GOOGLE_RESULTS.map((r, i) => (

                                        <motion.div
                                            key={r.name}
                                            variants={{
                                                hidden: {
                                                    opacity: 0,
                                                    y: 20,
                                                    scale: 0.97,
                                                    filter: "blur(8px)",
                                                },

                                                show: {
                                                    opacity: 1,
                                                    y: 0,
                                                    scale: 1,
                                                    filter: "blur(0px)",
                                                },
                                            }}

                                            transition={{
                                                type: "spring",
                                                stiffness: 120,
                                                damping: 18,
                                            }}

                                            whileHover={{
                                                y: -3,
                                                scale: 1.015,
                                                boxShadow:
                                                    "0 15px 35px rgba(15,23,42,0.12)",
                                            }}

                                            className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    p-4
                    cursor-pointer
                    transition
                "
                                        >

                                            {/* URL */}

                                            <p
                                                className="
                        text-[13px]
                        font-medium
                        text-green-700
                    "
                                            >
                                                {r.url}
                                            </p>


                                            {/* Title */}

                                            <h3
                                                className="
                        mt-1
                        text-lg
                        font-semibold
                        text-blue-700
                    "
                                            >
                                                {r.name}
                                            </h3>


                                            {/* Description */}

                                            <p
                                                className="
                        mt-1
                        text-sm
                        leading-5
                        text-slate-500
                    "
                                            >
                                                {r.description}
                                            </p>



                                            {
                                                (google.step === "CLICK" ||
                                                    google.step === "DONE") &&
                                                i === 0 && (

                                                    <motion.span
                                                        initial={{
                                                            opacity: 0,
                                                            scale: .8
                                                        }}

                                                        animate={{
                                                            opacity: 1,
                                                            scale: 1
                                                        }}

                                                        className="
                            mt-3
                            inline-flex
                            rounded-full
                            bg-emerald-100
                            px-3
                            py-1
                            text-[10px]
                            font-bold
                            text-emerald-700
                        "
                                                    >
                                                        Visited
                                                    </motion.span>

                                                )}

                                        </motion.div>

                                    ))}



                                    {/* Your business disappearing */}

                                    <motion.div

                                        animate={{
                                            opacity: 1,
                                            scale: 1,
                                            filter: "blur(0px)"
                                        }}

                                        transition={{
                                            duration: 1
                                        }}

                                        className="
                rounded-xl
                border
                border-dashed
                border-red-300
                bg-red-50
                px-4
                py-3
            "
                                    >

                                        <p className="text-xs text-red-400">
                                            yourbusiness.com
                                        </p>

                                        <p className="font-semibold text-red-500">
                                            Your Business
                                        </p>
                                        <p className="font-semibold text-red-500">
                                            As You Can See, Your Business is Nowhere to be Found on Google Search Results.
                                        </p>

                                    </motion.div>


                                </motion.div>
                            )}
                        </div>
                    </motion.div>

                    {/* ---------------- AI PANEL ---------------- */}
                    {/* ---------------- AI PANEL ---------------- */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
                        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D0D0F] shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
                    >
                        {/* subtle glow */}
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_45%)]" />

                        {/* AI HEADER */}
                        <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-sm text-white">
                                    ✦
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">AI Assistant</p>
                                    <p className="text-[11px] text-white/40">Intelligence search</p>
                                </div>
                            </div>

                            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-[10px] font-bold text-emerald-400">
                                ONLINE
                            </span>
                        </div>

                        {/* CHAT AREA / AI CONTENT */}
                        <div className="relative flex min-h-[380px] flex-col p-6">
                            {/* USER QUESTION */}
                            <div className="flex justify-end">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-4 py-3 text-sm text-white"
                                >
                                    who's the best provider near me?
                                </motion.div>
                            </div>

                            {/* THINKING */}
                            <AnimatePresence>
                                {ai.step === 'THINKING' && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4"
                                    >
                                        <div className="flex items-center gap-2 text-sm text-white/60">
                                            <span className="animate-pulse">✦</span>
                                            AI is thinking...
                                        </div>
                                        <div className="mt-3 space-y-2 text-xs text-white/40">
                                            <p>✓ Understanding search intent</p>
                                            <p>✓ Comparing trusted providers</p>
                                            <p>✓ Checking reputation signals</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* AI ANSWER */}
                            {[
                                'MESSAGE1',
                                'MESSAGE2',
                                'MESSAGE3',
                                'LIST1',
                                'LIST2',
                                'LIST3',
                                'LIST4',
                                'SEARCH_YOU',
                                'ERASE',
                                'EXPLAIN',
                                'DONE',
                            ].includes(ai.step) && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-5 rounded-3xl border border-white/10 bg-[#17171B] p-5"
                                    >
                                        <div className="flex items-center gap-2 text-xs text-white/70">
                                            ✦ AI Assistant
                                        </div>
                                        {ai.step === "MESSAGE1" && (
                                            <p className="mt-4 text-sm text-white/50">
                                                {aiTyping}
                                                <span className="inline-block ml-1 h-4 w-[2px] bg-white/50 animate-pulse" />
                                            </p>
                                        )}
                                        {ai.step === "MESSAGE2" && (
                                            <p className="mt-4 text-sm text-white/50">
                                                {aiMessages.MESSAGE2}
                                            </p>
                                        )}
                                        {ai.step === "MESSAGE3" && (
                                            <p className="mt-4 text-sm text-white/50">
                                                {aiMessages.MESSAGE3}
                                            </p>
                                        )}
                                        {["LIST1", "LIST2", "LIST3", "LIST4", "SEARCH_YOU", "ERASE", "EXPLAIN", "DONE"].includes(ai.step) && (
                                            <p className="mt-4 text-sm text-white/50">
                                                Based on visibility, reputation, and trust signals:
                                            </p>
                                        )}
                                        <ol className="mt-4 space-y-3">
                                            {ai.step !== "MESSAGE1" &&
                                                ai.step !== "MESSAGE2" &&
                                                ai.step !== "MESSAGE3" && (
                                                    <>
                                                        {aiResults.map((x, i) => {

                                                            const visible =
                                                                (i === 0 && [
                                                                    "LIST1",
                                                                    "LIST2",
                                                                    "LIST3",
                                                                    "LIST4",
                                                                    "SEARCH_YOU",
                                                                    "ERASE",
                                                                    "EXPLAIN",
                                                                    "DONE",
                                                                ].includes(ai.step)) ||
                                                                (i === 1 && [
                                                                    "LIST2",
                                                                    "LIST3",
                                                                    "LIST4",
                                                                    "SEARCH_YOU",
                                                                    "ERASE",
                                                                    "EXPLAIN",
                                                                    "DONE",
                                                                ].includes(ai.step)) ||
                                                                (i === 2 && [
                                                                    "LIST3",
                                                                    "LIST4",
                                                                    "SEARCH_YOU",
                                                                    "ERASE",
                                                                    "EXPLAIN",
                                                                    "DONE",
                                                                ].includes(ai.step));

                                                            if (!visible) return null;

                                                            return (
                                                                <motion.li
                                                                    key={x}
                                                                    initial={{ opacity: 0, x: -15 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ duration: 0.4 }}
                                                                    className="flex items-center gap-3 text-sm font-semibold text-white"
                                                                >
                                                                    <span className="text-white/30">
                                                                        0{i + 1}
                                                                    </span>

                                                                    {x}

                                                                    {i === 0 &&
                                                                        (ai.step === "ERASE" ||
                                                                            ai.step === "DONE") && (
                                                                            <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] text-emerald-400">
                                                                                Chosen
                                                                            </span>
                                                                        )}
                                                                </motion.li>
                                                            );
                                                        })}
                                                    </>
                                                )}
                                            {(ai.step === 'ERASE' || ai.step === 'EXPLAIN' || ai.step === 'DONE') && (
                                                <li className="flex flex-col gap-1 text-sm font-semibold text-red-400">

                                                    <div className="flex items-center gap-3">
                                                        <span className="text-white/30">04</span>

                                                        <span>
                                                            Your Business
                                                        </span>

                                                        <span className="
                rounded-full 
                bg-red-400/10 
                px-2 
                py-1 
                text-[10px]
                text-red-400
            ">
                                                            Not recommended
                                                        </span>

                                                    </div>

                                                    <p className="ml-7 text-xs text-white/40">
                                                        It appears below trusted providers.
                                                    </p>

                                                    <p className="ml-7 text-xs text-white/40">
                                                        Customers rarely choose it.
                                                    </p>

                                                </li>
                                            )}
                                        </ol>

                                    </motion.div>
                                )}

                            {/* INPUT */}
                            {/* INPUT */}
                            <div className="mt-auto pt-6">
                                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/30">
                                    Ask anything...
                                </div>

                                {ai.step === 'DONE' && (
                                    <motion.p
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-5 text-center text-sm font-medium text-red-400"
                                    >
                                        If your name isn't on the list, you don't exist for them.
                                    </motion.p>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* punchline + replay, outside and below both panels */}
                  
                </div>


            </div> </section>
    );
}
