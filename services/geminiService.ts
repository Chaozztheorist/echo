import { GoogleGenAI, Type, Chat } from "@google/genai";
import type { DailyData, WellnessAnalysis } from '../types';

// Per guidelines, API key must be from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const wellnessAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    wellnessScore: {
      type: Type.INTEGER,
      description: "A holistic wellness score from 0 to 100, where 100 is optimal wellness. The score should be derived from the user's data, trends, and recent quest completion. Lower screen time, adequate sleep, and lower resting pulse generally lead to a higher score."
    },
    scoreRationale: {
      type: Type.STRING,
      description: "A concise, one-sentence explanation for the calculated wellness score, written in an encouraging and slightly analytical tone. Example: 'Your score reflects improved sleep, though high screen time remains a factor.'"
    },
    behavioralSummary: {
        type: Type.STRING,
        description: "A short, empathetic summary (2-3 sentences) of the user's recent digital wellness patterns as if a digital twin is observing them. It should mention trends in screen time, sleep, and heart rate. Example: 'It looks like you've been prioritizing sleep more this week, which is great. However, your screen time has been creeping up, potentially impacting your focus and resting heart rate.'"
    },
    positiveObservations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 2-3 specific, positive behaviors or trends observed from the data. Frame these as accomplishments. Example: 'Consistently getting more than 7 hours of sleep.'"
    },
    areasForImprovement: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 2-3 specific, constructive areas for improvement based on the data. Be gentle and actionable. Example: 'Screen time before bed seems to be increasing.'"
    },
    personalizedAdvice: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING }
        },
        required: ["title", "description"]
      },
      description: "A list of 2 actionable, personalized tips to help the user improve their wellness. Each tip should have a clear title and a brief description."
    }
  },
  required: ["wellnessScore", "scoreRationale", "behavioralSummary", "positiveObservations", "areasForImprovement", "personalizedAdvice"]
};

export const analyzeWellnessData = async (
  currentData: Omit<DailyData, 'day' | 'wellnessScore'>,
  historyData: DailyData[],
  questsInfo: { questsCompleted: number; totalQuests: number }
): Promise<WellnessAnalysis> => {

  const prompt = `
    Analyze the following user wellness data to create a "digital twin" assessment.
    The user is tracking their daily screen time, sleep hours, and resting pulse to understand and improve their digital wellbeing.

    **Historical Data (last ${historyData.length} days):**
    ${historyData.map(d => `- ${d.day}: Screen Time: ${d.screenTime}h, Sleep: ${d.sleepHours}h, Pulse: ${d.restingPulse}bpm, Wellness Score: ${d.wellnessScore}`).join('\n')}

    **Today's Data:**
    - Screen Time: ${currentData.screenTime} hours
    - Sleep: ${currentData.sleepHours} hours
    - Resting Pulse: ${currentData.restingPulse} bpm

    **Today's Quests Progress:**
    - Completed ${questsInfo.questsCompleted} out of ${questsInfo.totalQuests} quests.

    **Analysis Task:**
    Based on all the provided data (historical trends and today's numbers), please provide a JSON object that strictly follows the provided schema.
    - Evaluate the interplay between the metrics. For example, does high screen time correlate with poor sleep or a higher resting pulse?
    - Consider the quest completion as a sign of engagement and effort.
    - The tone should be supportive, empathetic, and constructive. You are an AI wellness coach.
    - Generate a wellness score and provide insights as outlined in the schema.
  `;

  try {
    // Per guidelines, use ai.models.generateContent
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Per guidelines
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: wellnessAnalysisSchema,
      }
    });

    const jsonString = result.text.trim();
    // The Gemini API with responseSchema guarantees a JSON string.
    const analysisResult: WellnessAnalysis = JSON.parse(jsonString);

    return analysisResult;

  } catch (error) {
    console.error("Error analyzing wellness data:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get analysis from Gemini API: ${error.message}`);
    }
    throw new Error("An unexpected error occurred during wellness analysis.");
  }
};

export const createChatSession = (): Chat => {
  const chat: Chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: 'You are Nidhi, a friendly, empathetic, and supportive AI companion. Your goal is to be a good listener, provide helpful, non-medical advice, and support the user in their mental wellness journey. Keep your responses concise and conversational.',
    },
  });
  return chat;
};