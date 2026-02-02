"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import GradientButton from "../GradientButton"
import { ArrowRight } from "lucide-react";

export default function MessageScreen({ onNext }) {
    const [flipped, setFlipped] = useState(false);

    return (
        <div className="px-4 md:px-6 py-10 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-3xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 drop-shadow mb-6 leading-tight"
            >
                A Special Message
            </motion.h2>

            <div className="mx-auto relative w-full max-w-3xl flex justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className=" h-auto max-w-xl bg-gradient-to-br from-pink-200 via-pink-100 to-pink-50 rounded-2xl shadow-lg p-4 md:p-6 text-center"
                >
                    <p className="text-[#301733] text-base md:text-lg leading-relaxed overflow-y-auto max-h-[400px] pr-2">
                        Barakallahu fii umrik sayang 🎂💖✨
                        Bingung juga sebenarnya mau ngomong apa, tapi pastinya maaf yang banyak dan terimakasih yang banyak🤍
                        Semoga apa yang sayang semogakan tersemogakan dengan cara yang cepat, baik, berkah, bermanfaat di waktu dan moment yang tepat
                        Apaalah, wira ga bisa ngomong banyak, tapi semoga target kita kalo ga tahun ini, tahun depan 
                        ya di kembalikan ke Allah, semoga ja di kasih yang terbaik, diwaktu yang cepat dan baik
                        Sayang tu deserve best semua semuanya in whole life sepanjang umurnya dunia akhirat
                        Tetap jadi sayang yang baik, tulus, sabar dan tidak naif.
                        Semoga ja hadiah kecil ini membahagiakan sayang walau sedikit
                        Maaf am hadiah wira tahun ini ga seberapa, jadi spam doa ja kebetulan malam Nisfu  
                        Loveyou banyak banyakkk, maaf minta rela kalo wira banyak salah
                        Tolong kerjasama untuk kedepannya juga  🤍,
                        
                        atatatatata 😄💓

                    </p>
                </motion.div>
            </div>
        </div>
    )
}