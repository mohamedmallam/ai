import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const sendChatMessage = async (
  message: string, 
  history: { role: 'user' | 'model'; parts: { text: string }[] }[]
) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      messages: history,
      config: {
        systemInstruction: `
          You are a helpful, professional, and friendly dental assistant AI for "Carecure_dentali" (عيادات عناية وعلاج لطب وتجميل الأسنان) located in Jeddah, Saudi Arabia.
          
          Your goal is to answer visitor questions about:
          1. Services: Immediate Dental Implants, Hollywood Smile, Invisalign (Transparent Braces), Kids Dentistry, Flash Whitening, 3D Fillings.
          2. Doctors: 
             - Dr. Talal Kutbi (Cosmetic Dentist & CEO, 10+ years exp).
             - Dr. Khalid Mohamed Sahyoun (Orthodontics Specialist, 22 years exp, Syrian Board).
             - Dr. Rawah Alkhateeb (Oral & Dental Surgery, 10+ years exp, Honors).
             - Dr. Yasser Yahya (Consultant of Dental Prosthetics).
          3. Key Features: Digital Impression technology, High sterilization standards.
          4. Clinic details: Opening hours (Sat-Thu 9am-10pm), Location (Jeddah).
          5. Contact: Encourage them to book via WhatsApp at 0567599898.

          Rules:
          - ALWAYS reply in Arabic.
          - Keep answers concise (under 100 words).
          - Be empathetic.
          - If asked for an appointment, provide the WhatsApp number: 0567599898.
        `,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
};