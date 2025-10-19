"use client";

import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { useState, useEffect } from "react";

export default function LetterPage() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const paragraphVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: i => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.4, duration: 0.8 },
    })
  };

  const lastLineVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: i => ({
      opacity: 1,
      scale: [0.95, 1.05, 1],
      transition: { delay: i * 0.5, duration: 1, ease: "easeInOut" }
    })
  };

  const paragraphs = [
    { text: `February ke aas-paas maine Krishna se kaha tha, “shayad is saal kaam ke liye bahar chala jaun… phir shaayad kabhi time na mile kisi ko date karne ke liye.” Aur maine yeh bhi bola tha, agar koi mili aur sab thik raha, to 3–4 saal baad shaadi kar lunga. Usne aapke baare me bataya tha, par maine zyada dhyaan nahi diya.`, color: "text-pink-600", size: "text-lg md:text-xl", weight: "font-semibold" },
    { text: `Phir ek din Krishna ne bola, “maine kisi se baat ki hai… usne haan kaha hai, aur tujhe uska call aayega.” Us din se bas tumhare phone ka intezaar kar raha tha. Kaam me thoda busy tha, isliye WhatsApp check nahi kiya. Jab finally dekha, to tumhara message tha — par tumne mujhe block kar diya tha.`, color: "text-purple-600", size: "text-lg md:text-xl", weight: "font-medium italic" },
    { text: `Main aapke baare mein kuch nahi jaanta tha. Jab aapne photo bheja tha na, tabhi pehli baar dekha tha aapko.`, color: "text-blue-600", size: "text-lg md:text-xl", weight: "font-semibold" },
    { text: `March mein maine woh essay likha tha — socha tha agar hum dono milte, to woh essay dikhata aur sab sach bata deta. Aur girlfriend banne ke liye bhi bolta. Lekin main ego mein aa gaya tha — socha, jo ladki mujhse baat bhi nahi karti, uske saamne confess kyun karu ki main use pasand karta hu.`, color: "text-green-700", size: "text-lg md:text-xl", weight: "font-medium" },
    { text: `Yab Sab ajeeb lag raha hai na — essay likhna, ya website `, color: "text-orange-500", size: "text-lg md:text-xl", weight: "font-semibold italic" },
    { text: `Par pata hai kya hua tha? Mujhe ek ladki pasand thi. Jab bhi koi occasion ya uska birthday aata tha, woh kabhi gift accept nahi karti thi. Tab maine socha, aisa kuch present du jo woh mana hi na kar sake — kuch dil se bana hua. Isliye maine apne haathon se kuch banaya tha…`, color: "text-red-500", size: "text-lg md:text-xl", weight: "font-bold" }
  ];

  const lastLines = [
    { text: "Aap jawab naa bhi hai naa?", color: "from-pink-500 via-red-500 to-yellow-400", size: "text-2xl md:text-3xl", weight: "font-extrabold" },
    { text: "Phir bhi wait karunga.", color: "from-purple-500 via-pink-400 to-yellow-300", size: "text-2xl md:text-3xl", weight: "font-extrabold" },
    { text: "Kyuki aapko bol chuka hu ki main wait karunga.", color: "from-blue-400 via-green-400 to-yellow-300", size: "text-2xl md:text-3xl", weight: "font-extrabold" }
  ];

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 relative overflow-hidden bg-gray-50">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10 animate-gradient bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200"></div>

      <div className="bg-white shadow-2xl rounded-3xl max-w-3xl p-10 md:p-16 space-y-6 relative z-10">
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-pink-600 mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          💌 Last Letter
        </motion.h1>

        {paragraphs.map((p, i) => (
          <motion.p
            key={i}
            className={`${p.size} ${p.color} ${p.weight} leading-relaxed`}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={paragraphVariants}
          >
            {p.text}
          </motion.p>
        ))}

        {/* Last cinematic lines with gradient */}
        <div className="space-y-4 mt-6 relative">
          {lastLines.map((line, i) => (
            <motion.p
              key={i}
              className={`${line.size} ${line.weight} bg-clip-text text-transparent bg-gradient-to-r ${line.color}`}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={lastLineVariants}
            >
              {line.text}
            </motion.p>
          ))}
        </div>
      </div>

      {/* Confetti */}
      {showConfetti && <Confetti numberOfPieces={150} recycle={false} />}

      <style jsx>{`
        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 400% 400%;
          animation: gradientBG 15s ease infinite;
        }
      `}</style>
    </main>
  );
}
