
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateAdvantageProfile = async (notes: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Transform these qualitative interview notes into a structured "Advantage Profile" for a Special Education Needs (SEN) student. Focus on strengths, precision, routine-handling, and specific character traits that would benefit an employer. 
    
    Notes: ${notes}
    
    Output format: A concise, professional 2-paragraph summary.`,
  });
  return response.text;
};

export const matchStudentToJob = async (studentProfile: string, jobDescription: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Act as an expert SEN Career Counselor. Compare this student's Advantage Profile with the Employer's Job Requirement.
    
    Student Profile: ${studentProfile}
    Job Description: ${jobDescription}
    
    Return the result as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "Match score from 0-100" },
          reasoning: { type: Type.STRING, description: "Detailed explanation of why they fit" },
          fitCard: { type: Type.STRING, description: "A catchy 1-sentence fit card for HR" }
        },
        required: ["score", "reasoning", "fitCard"]
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export const generateESGReport = async (stats: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a professional ESG (Environmental, Social, and Governance) report section focused on Social Impact and Disability Inclusion based on these raw internship metrics: ${stats}. Focus on hours contributed, impact on student growth, and diversity milestones.`,
  });
  return response.text;
};
