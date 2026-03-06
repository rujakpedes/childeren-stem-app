"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getGameState, createProfile } from "@/lib/store";
import { AgeGroup } from "@/lib/types";
import FloatingElements from "@/components/FloatingElements";

const avatars = [
  { id: "astronaut", emoji: "🧑‍🚀", label: "Astronaut" },
  { id: "scientist", emoji: "🧑‍🔬", label: "Scientist" },
  { id: "robot", emoji: "🤖", label: "Robot" },
  { id: "dragon", emoji: "🐉", label: "Dragon" },
  { id: "unicorn", emoji: "🦄", label: "Unicorn" },
  { id: "superhero", emoji: "🦸", label: "Hero" },
  { id: "wizard", emoji: "🧙", label: "Wizard" },
  { id: "alien", emoji: "👽", label: "Alien" },
];

const ageOptions: AgeGroup[] = [5, 6, 7, 8, 9, 10];

type Step = "welcome" | "name" | "age" | "avatar" | "ready";

export default function LandingPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("welcome");
  const [name, setName] = useState("");
  const [age, setAge] = useState<AgeGroup | null>(null);
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    const state = getGameState();
    if (state.profile) {
      setHasProfile(true);
    }
  }, []);

  const handleContinue = () => {
    router.push("/dashboard");
  };

  const handleNewProfile = () => {
    setHasProfile(false);
    setStep("name");
  };

  const handleCreateProfile = () => {
    if (name && age && selectedAvatar) {
      const avatar = avatars.find((a) => a.id === selectedAvatar);
      createProfile(name, age, avatar?.emoji || "🧑‍🚀");
      setStep("ready");
    }
  };

  const handleStart = () => {
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <FloatingElements count={20} />

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {/* WELCOME / RETURNING USER */}
          {(step === "welcome" || hasProfile) && step === "welcome" && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center max-w-md w-full"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-6"
              >
                <div className="text-8xl mb-4">🚀</div>
              </motion.div>

              <h1 className="text-5xl font-bold text-white font-[var(--font-heading)] text-shadow mb-3">
                STEMQuest
              </h1>
              <p className="text-xl text-white/80 font-semibold mb-2">
                Learn • Play • Discover
              </p>
              <p className="text-white/60 mb-8">
                Fun science, technology, engineering &amp; math adventures for kids!
              </p>

              <div className="space-y-4">
                {hasProfile ? (
                  <>
                    <motion.button
                      onClick={handleContinue}
                      className="w-full py-4 bg-white text-primary rounded-2xl font-bold text-xl shadow-xl"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Continue Playing! 🎮
                    </motion.button>
                    <motion.button
                      onClick={handleNewProfile}
                      className="w-full py-3 bg-white/20 text-white rounded-2xl font-semibold backdrop-blur-sm"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      New Player ✨
                    </motion.button>
                  </>
                ) : (
                  <motion.button
                    onClick={() => setStep("name")}
                    className="w-full py-4 bg-white text-primary rounded-2xl font-bold text-xl shadow-xl"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{ boxShadow: ["0 0 0 0 rgba(255,255,255,0.4)", "0 0 0 15px rgba(255,255,255,0)", "0 0 0 0 rgba(255,255,255,0.4)"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Start Adventure! 🌟
                  </motion.button>
                )}
              </div>

              <div className="flex justify-center gap-6 mt-10 text-white/40">
                <span className="text-2xl">🔬</span>
                <span className="text-2xl">💻</span>
                <span className="text-2xl">🏗️</span>
                <span className="text-2xl">🧮</span>
              </div>
            </motion.div>
          )}

          {/* STEP: NAME */}
          {step === "name" && !hasProfile && (
            <motion.div
              key="name"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="text-center max-w-md w-full"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-6"
              >
                👋
              </motion.div>

              <h2 className="text-3xl font-bold text-white font-[var(--font-heading)] mb-2">
                What&apos;s your name?
              </h2>
              <p className="text-white/70 mb-8">
                Tell us your name so we can personalize your adventure!
              </p>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type your name..."
                maxLength={20}
                className="w-full text-center text-2xl font-bold py-4 px-6 rounded-2xl bg-white/90 text-text-dark placeholder:text-gray-400 outline-none focus:ring-4 focus:ring-white/50 mb-6"
                autoFocus
              />

              <motion.button
                onClick={() => name.trim() && setStep("age")}
                disabled={!name.trim()}
                className="w-full py-4 bg-white text-primary rounded-2xl font-bold text-xl shadow-xl disabled:opacity-50"
                whileHover={name.trim() ? { scale: 1.05 } : undefined}
                whileTap={name.trim() ? { scale: 0.95 } : undefined}
              >
                Next →
              </motion.button>
            </motion.div>
          )}

          {/* STEP: AGE */}
          {step === "age" && (
            <motion.div
              key="age"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="text-center max-w-md w-full"
            >
              <div className="text-6xl mb-4">🎂</div>
              <h2 className="text-3xl font-bold text-white font-[var(--font-heading)] mb-2">
                How old are you, {name}?
              </h2>
              <p className="text-white/70 mb-8">
                We&apos;ll pick the perfect challenges for your age!
              </p>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {ageOptions.map((a) => (
                  <motion.button
                    key={a}
                    onClick={() => setAge(a)}
                    className={`py-5 rounded-2xl font-bold text-2xl transition-all ${
                      age === a
                        ? "bg-white text-primary shadow-xl scale-105"
                        : "bg-white/20 text-white hover:bg-white/30"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {a}
                  </motion.button>
                ))}
              </div>

              <motion.button
                onClick={() => age && setStep("avatar")}
                disabled={!age}
                className="w-full py-4 bg-white text-primary rounded-2xl font-bold text-xl shadow-xl disabled:opacity-50"
                whileHover={age ? { scale: 1.05 } : undefined}
                whileTap={age ? { scale: 0.95 } : undefined}
              >
                Next →
              </motion.button>

              <button
                onClick={() => setStep("name")}
                className="mt-3 text-white/60 text-sm"
              >
                ← Back
              </button>
            </motion.div>
          )}

          {/* STEP: AVATAR */}
          {step === "avatar" && (
            <motion.div
              key="avatar"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="text-center max-w-md w-full"
            >
              <div className="text-6xl mb-4">🎭</div>
              <h2 className="text-3xl font-bold text-white font-[var(--font-heading)] mb-2">
                Pick your character!
              </h2>
              <p className="text-white/70 mb-8">
                Who will go on this STEM adventure?
              </p>

              <div className="grid grid-cols-4 gap-3 mb-6">
                {avatars.map((avatar) => (
                  <motion.button
                    key={avatar.id}
                    onClick={() => setSelectedAvatar(avatar.id)}
                    className={`py-4 rounded-2xl flex flex-col items-center gap-1 transition-all ${
                      selectedAvatar === avatar.id
                        ? "bg-white shadow-xl scale-105"
                        : "bg-white/20 hover:bg-white/30"
                    }`}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-3xl">{avatar.emoji}</span>
                    <span
                      className={`text-xs font-semibold ${
                        selectedAvatar === avatar.id
                          ? "text-primary"
                          : "text-white/80"
                      }`}
                    >
                      {avatar.label}
                    </span>
                  </motion.button>
                ))}
              </div>

              <motion.button
                onClick={handleCreateProfile}
                disabled={!selectedAvatar}
                className="w-full py-4 bg-white text-primary rounded-2xl font-bold text-xl shadow-xl disabled:opacity-50"
                whileHover={selectedAvatar ? { scale: 1.05 } : undefined}
                whileTap={selectedAvatar ? { scale: 0.95 } : undefined}
              >
                Let&apos;s Go! 🚀
              </motion.button>

              <button
                onClick={() => setStep("age")}
                className="mt-3 text-white/60 text-sm"
              >
                ← Back
              </button>
            </motion.div>
          )}

          {/* STEP: READY */}
          {step === "ready" && (
            <motion.div
              key="ready"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-center max-w-md w-full"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-8xl mb-6"
              >
                🎉
              </motion.div>

              <h2 className="text-4xl font-bold text-white font-[var(--font-heading)] mb-3">
                Welcome, {name}!
              </h2>
              <p className="text-xl text-white/80 mb-2">
                Your STEM adventure begins now!
              </p>
              <p className="text-white/60 mb-8">
                Complete daily challenges, earn badges, and become a STEM
                champion!
              </p>

              <div className="grid grid-cols-4 gap-3 mb-8">
                {[
                  { emoji: "🔬", label: "Science" },
                  { emoji: "💻", label: "Tech" },
                  { emoji: "🏗️", label: "Build" },
                  { emoji: "🧮", label: "Math" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="bg-white/20 rounded-2xl p-3 backdrop-blur-sm"
                  >
                    <div className="text-2xl">{item.emoji}</div>
                    <div className="text-xs text-white font-semibold mt-1">
                      {item.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                onClick={handleStart}
                className="w-full py-4 bg-white text-primary rounded-2xl font-bold text-xl shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(255,255,255,0.4)",
                    "0 0 0 15px rgba(255,255,255,0)",
                    "0 0 0 0 rgba(255,255,255,0.4)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Start Learning! 🚀
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
