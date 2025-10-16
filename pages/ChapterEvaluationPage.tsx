import React, { useState, useMemo } from 'react';
import ChapterEditor from '../components/ChapterEditor';
import EvaluationResultComponent from '../components/EvaluationResult';
import { EvaluationResult, WorldWiki } from '../types';
import { evaluateChapter } from '../services/geminiService';

interface ChapterEvaluationPageProps {
    worldWiki: WorldWiki;
    setWorldWiki: React.Dispatch<React.SetStateAction<WorldWiki>>;
}

const ChapterEvaluationPage: React.FC<ChapterEvaluationPageProps> = ({ worldWiki }) => {
    const [chapterText, setChapterText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<EvaluationResult | null>(null);

    const isReadyForEvaluation = useMemo(() => {
        return worldWiki.coreSetting.trim() !== '' || worldWiki.authorIntent.trim() !== '' || worldWiki.characterDossiers.length > 0;
    }, [worldWiki]);

    const handleEvaluate = async () => {
        if (!isReadyForEvaluation || !chapterText.trim()) return;

        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const evaluationResult = await evaluateChapter(chapterText, worldWiki);
            setResult(evaluationResult);
        } catch (err) {
            setError(err instanceof Error ? err.message : '发生未知错误。');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-8">
             <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 text-center">
                 <h2 className="text-2xl font-bold mb-2 text-gray-100">章节评估</h2>
                 <p className="text-gray-400">
                    在此处粘贴单个章节，AI将对照您的世界维基检查其连贯性与细节。
                </p>
            </div>
            
            {error && (
                <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
                    <strong className="font-bold">评估失败: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" style={{ minHeight: '500px' }}>
                <ChapterEditor
                    chapterText={chapterText}
                    setChapterText={setChapterText}
                    onEvaluate={handleEvaluate}
                    isLoading={isLoading}
                    isReady={isReadyForEvaluation}
                />
                <EvaluationResultComponent result={result} />
            </div>
        </div>
    );
};

export default ChapterEvaluationPage;
