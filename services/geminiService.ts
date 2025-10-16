import { GoogleGenAI, Type } from "@google/genai";
import { EvaluationResult, VolumeEvaluationResult, WorldWiki, WikiListItem } from '../types';

// Per guidelines, API key must be from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

function formatWiki(wiki: WorldWiki): string {
    const formatList = (title: string, items: WikiListItem[]): string => {
        if (items.length === 0) return '';
        return `### ${title}\n${items.map(item => `- ${item.content}`).join('\n')}\n`;
    };

    return `
## World Knowledge Base
This is the ground truth for the story.

### Core Setting
${wiki.coreSetting || 'Not provided.'}

${formatList('Character Dossiers', wiki.characterDossiers)}
${formatList('Timeline', wiki.timeline)}
${formatList('Unresolved Foreshadowing', wiki.unresolvedForeshadowing)}
${formatList('Volume Summaries', wiki.volumeSummaries)}

### Author Intent & Thematic Core
${wiki.authorIntent || 'Not provided.'}
    `.trim();
}

const evaluationResultSchema = {
    type: Type.OBJECT,
    properties: {
        overall: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Overall score from 1-10." },
                feedback: { type: Type.STRING, description: "Overall feedback summary." },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of strengths." },
                weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of weaknesses/areas for improvement." },
            },
            required: ['score', 'feedback', 'strengths', 'weaknesses'],
        },
        consistency: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Consistency score from 1-10." },
                feedback: { type: Type.STRING, description: "Feedback on consistency with the world wiki." },
                details: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific examples of consistency or inconsistency." },
            },
            required: ['score', 'feedback', 'details'],
        },
        plotHoles: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Plot hole score from 1-10 (10 means no plot holes)." },
                feedback: { type: Type.STRING, description: "Feedback on potential plot holes." },
                details: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of identified plot holes or logical gaps." },
            },
            required: ['score', 'feedback', 'details'],
        },
        characterVoice: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Character voice consistency score from 1-10." },
                feedback: { type: Type.STRING, description: "Feedback on character voice." },
                details: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Examples of strong or weak character voice." },
            },
            required: ['score', 'feedback', 'details'],
        },
        pacing: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Pacing score from 1-10." },
                feedback: { type: Type.STRING, description: "Feedback on the chapter's pacing." },
                details: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific comments on pacing." },
            },
            required: ['score', 'feedback', 'details'],
        },
    },
    required: ['overall', 'consistency', 'plotHoles', 'characterVoice', 'pacing'],
};


const volumeEvaluationResultSchema = {
    type: Type.OBJECT,
    properties: {
        overall: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Overall score for the volume from 1-10." },
                feedback: { type: Type.STRING, description: "Overall feedback summary for the volume." },
                summary: { type: Type.STRING, description: "A concise summary of the volume's key plot points and developments." },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of the volume's major strengths." },
                weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of the volume's major weaknesses." },
            },
            required: ['score', 'feedback', 'summary', 'strengths', 'weaknesses'],
        },
        characterArcs: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Score for character arcs from 1-10." },
                feedback: { type: Type.STRING, description: "Feedback on the development and consistency of major character arcs." },
                examples: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Specific examples illustrating the feedback on character arcs." },
            },
            required: ['score', 'feedback', 'examples'],
        },
        plotStructure: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Score for the overall plot structure from 1-10." },
                feedback: { type: Type.STRING, description: "Feedback on the volume's plot structure (e.g., rising action, climax, resolution)." },
                examples: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Examples of effective or ineffective plot structure elements." },
            },
            required: ['score', 'feedback', 'examples'],
        },
        thematicConsistency: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Score for thematic consistency from 1-10." },
                feedback: { type: Type.STRING, description: "Feedback on how well the volume explores and develops its core themes." },
                examples: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Examples of scenes or plot points that reinforce or contradict the themes." },
            },
             required: ['score', 'feedback', 'examples'],
        },
        pacingAcrossVolume: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "Score for the volume's overall pacing from 1-10." },
                feedback: { type: Type.STRING, description: "Feedback on the pacing across the entire volume." },
                examples: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Examples of well-paced sections or areas that drag/rush." },
            },
            required: ['score', 'feedback', 'examples'],
        },
    },
    required: ['overall', 'characterArcs', 'plotStructure', 'thematicConsistency', 'pacingAcrossVolume'],
};


export const evaluateChapter = async (chapterText: string, worldWiki: WorldWiki): Promise<EvaluationResult> => {
    const wikiContent = formatWiki(worldWiki);

    const prompt = `
You are an expert novel editor AI with a deep understanding of narrative structure, character development, and world-building. Your task is to evaluate a single chapter of a novel based on the provided World Knowledge Base.

**World Knowledge Base:**
${wikiContent}

**Chapter Text to Evaluate:**
---
${chapterText}
---

Please provide a detailed evaluation of the chapter. Focus on:
1.  **Consistency:** Does the chapter align with the established facts in the knowledge base (characters, setting, timeline, etc.)?
2.  **Plot Holes:** Are there any logical gaps or contradictions within the chapter or in relation to the knowledge base?
3.  **Character Voice:** Do the characters speak and act in a way that is consistent with their established personalities?
4.  **Pacing:** How is the pacing of the chapter? Is it too fast, too slow, or just right for the events it depicts?

Provide your evaluation in the specified JSON format. The feedback should be constructive and actionable for the author. All scores should be on a scale of 1 to 10.
`;

    try {
        const response = await ai.models.generateContent({
            // Fix: Use gemini-2.5-pro for complex text tasks as per guidelines
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: evaluationResultSchema,
            },
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as EvaluationResult;
    } catch (error) {
        console.error("Error evaluating chapter:", error);
        throw new Error("Failed to get a valid evaluation from the AI. The response might be blocked or contain invalid JSON.");
    }
};


export const evaluateVolume = async (volumeText: string, worldWiki: WorldWiki): Promise<VolumeEvaluationResult> => {
    const wikiContent = formatWiki(worldWiki);

    const prompt = `
You are an expert novel editor AI specializing in macro-level narrative analysis. Your task is to evaluate an entire volume of a novel based on the provided World Knowledge Base.

**World Knowledge Base:**
${wikiContent}

**Full Volume Text to Evaluate:**
---
${volumeText}
---

Please provide a high-level, structural evaluation of the volume. Focus on:
1.  **Overall Impression:** Provide a summary of the volume's plot, your general feedback, and its main strengths and weaknesses.
2.  **Character Arcs:** Do the main characters undergo meaningful development throughout the volume? Are their arcs believable?
3.  **Plot Structure:** Does the volume have a clear and effective structure (e.g., setup, rising action, climax, falling action, resolution)?
4.  **Thematic Consistency:** Does the volume consistently explore and develop the core themes outlined in the author's intent?
5.  **Pacing Across Volume:** How is the pacing over the entire volume? Are there sections that drag or feel rushed?

Provide your evaluation in the specified JSON format. The feedback should be constructive and actionable for the author. All scores should be on a scale of 1 to 10.
`;

    try {
        const response = await ai.models.generateContent({
            // Fix: Use gemini-2.5-pro for complex text tasks as per guidelines
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: volumeEvaluationResultSchema,
            },
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as VolumeEvaluationResult;
    } catch (error) {
        console.error("Error evaluating volume:", error);
        throw new Error("Failed to get a valid evaluation from the AI. The response might be blocked or contain invalid JSON.");
    }
};
