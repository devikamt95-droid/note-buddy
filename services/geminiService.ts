
import { GoogleGenAI, Type } from "@google/genai";
import { Note } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const summarizeNotes = async (notes: Note[]) => {
  if (notes.length === 0) return "No notes available to summarize.";

  const notesText = notes.map(n => `Subject: ${n.subject}\nTitle: ${n.title}\nContent: ${n.content}`).join("\n---\n");
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Summarize the following lecture notes for a student who missed class. Organize by subject and highlight key takeaways:\n\n${notesText}`,
    config: {
      temperature: 0.7,
      topP: 0.9,
    },
  });

  return response.text || "Failed to generate summary.";
};

export const chatWithNotes = async (notes: Note[], userQuery: string) => {
  const notesText = notes.map(n => `Title: ${n.title}\nContent: ${n.content}`).join("\n\n");
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are a helpful study assistant. Use the following class notes to answer the student's question accurately.\n\nNotes Context:\n${notesText}\n\nStudent Question: ${userQuery}`,
    config: {
      temperature: 0.5,
    },
  });

  return response.text || "I'm sorry, I couldn't process that request.";
};
