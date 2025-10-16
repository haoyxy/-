// types.ts

export interface WikiListItem {
    id: string;
    content: string;
}

export interface WorldWiki {
    coreSetting: string;
    characterDossiers: WikiListItem[];
    timeline: WikiListItem[];
    unresolvedForeshadowing: WikiListItem[];
    volumeSummaries: WikiListItem[];
    authorIntent: string;
}

// Evaluation results remain the same as they define the output structure
export interface EvaluationResult {
    overall: {
        score: number;
        feedback: string;
        strengths: string[];
        weaknesses: string[];
    };
    consistency: {
        score: number;
        feedback: string;
        details: string[];
    };
    plotHoles: {
        score: number;
        feedback: string;
        details: string[];
    };
    characterVoice: {
        score: number;
        feedback: string;
        details: string[];
    };
    pacing: {
        score: number;
        feedback: string;
        details: string[];
    };
}

export interface VolumeEvaluationResult {
    overall: {
        score: number;
        feedback: string;
        summary: string;
        strengths: string[];
        weaknesses: string[];
    };
    characterArcs: {
        score: number;
        feedback: string;
        examples: string[];
    };
    plotStructure: {
        score: number;
        feedback: string;
        examples: string[];
    };
    thematicConsistency: {
        score: number;
        feedback: string;
        examples: string[];
    };
    pacingAcrossVolume: {
        score: number;
        feedback: string;
        examples: string[];
    };
}
