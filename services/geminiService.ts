
import { GoogleGenAI, Type } from "@google/genai";
import { SoftSellContent } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTopicIdeas = async (topic: string): Promise<string[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Hasilkan 3 ayat pendek dan menarik (tidak lebih 15 patah perkataan setiap satu) untuk status media sosial berkaitan topik "${topic}". Format jawapan dalam bentuk JSON array of strings. Contoh: ["ayat 1", "ayat 2", "ayat 3"]`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING
                    }
                }
            }
        });
        
        const jsonText = response.text.trim();
        const ideas = JSON.parse(jsonText);
        return Array.isArray(ideas) ? ideas : [];
    } catch (error) {
        console.error("Error generating topic ideas:", error);
        throw new Error("Failed to generate topic ideas from AI.");
    }
};

export const generateSoftSellCopy = async (softSellContent: SoftSellContent): Promise<string> => {
    const { hook, problem, solution, cta } = softSellContent;

    const finalHook = hook || "Ramai tak sedar...";
    const finalProblem = problem || "Masalah biasa bila buat perkara ni...";
    const finalSolution = solution || "Kami bantu dengan cara mudah dan berkesan.";
    const finalCta = cta || "Nak tahu lebih? Klik link di bio sekarang!";

    const prompt = `Anda adalah pakar penulisan iklan (copywriter) media sosial yang mahir dalam Bahasa Melayu.
Tulis satu pos 'soft selling' berdasarkan maklumat berikut:

Hook: ${finalHook}
Masalah: ${finalProblem}
Solusi: ${finalSolution}
Seruan Tindakan (CTA): ${finalCta}

Pastikan penulisan anda mesra, menarik, dan menggunakan format perenggan yang sesuai (dengan emoji) untuk media sosial seperti Facebook atau Instagram. Jaga agar pos tidak terlalu panjang dan mudah dibaca.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text;
    } catch (error) {
        console.error("Error generating soft-sell copy:", error);
        throw new Error("Failed to generate soft-sell copy from AI.");
    }
};
