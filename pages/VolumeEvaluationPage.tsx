import React, { useState, useMemo } from 'react';
import VolumeEditor from '../components/VolumeEditor';
import VolumeEvaluationResultComponent from '../components/VolumeEvaluationResult';
import { VolumeEvaluationResult, WorldWiki, WikiListItem } from '../types';
import { evaluateVolume } from '../services/geminiService';

interface VolumeEvaluationPageProps {
    worldWiki: WorldWiki;
    setWorldWiki: React.Dispatch<React.SetStateAction<WorldWiki>>;
}

const VolumeEvaluationPage: React.FC<VolumeEvaluationPageProps> = ({ worldWiki, setWorldWiki }) => {
    const [volumeText, setVolumeText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<VolumeEvaluationResult | null>(null);

    const isReadyForEvaluation = useMemo(() => {
        return worldWiki.coreSetting.trim() !== '' || worldWiki.authorIntent.trim() !== '' || worldWiki.characterDossiers.length > 0;
    }, [worldWiki]);

    const handleEvaluate = async () => {
        if (!isReadyForEvaluation || !volumeText.trim()) return;

        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const evaluationResult = await evaluateVolume(volumeText, worldWiki);
            setResult(evaluationResult);
        } catch (err) {
            setError(err instanceof Error ? err.message : '发生未知错误。');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSaveSummary = (summary: string) => {
        const volumeNumber = worldWiki.volumeSummaries.length + 1;
        const newSummary: WikiListItem = {
            id: Date.now().toString(),
            content: `第 ${volumeNumber} 卷摘要: ${summary}`
        };
        setWorldWiki(prevWiki => ({
            ...prevWiki,
            volumeSummaries: [...prevWiki.volumeSummaries, newSummary]
        }));
        // Optionally, provide feedback to the user that the summary was saved.
        alert("摘要已成功存入世界维基！");
    };

    return (
        <div className="space-y-8">
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 text-center">
                 <h2 className="text-2xl font-bold mb-2 text-gray-100">卷评估</h2>
                 <p className="text-gray-400">
                    在此处粘贴一整卷的内容，AI将根据您的世界维基进行宏观结构分析。
                </p>
            </div>

            {error && (
                <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
                    <strong className="font-bold">评估失败: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" style={{ minHeight: '600px' }}>
                <VolumeEditor
                    volumeText={volumeText}
                    setVolumeText={setVolumeText}
                    onEvaluate={handleEvaluate}
                    isLoading={isLoading}
                    isReady={isReadyForEvaluation}
                />
                <VolumeEvaluationResultComponent result={result} onSaveSummary={handleSaveSummary} />
            </div>
        </div>
    );
};

export default VolumeEvaluationPage;
