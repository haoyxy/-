import React from 'react';
import { VolumeEvaluationResult as VolumeEvaluationResultType } from '../types';
import { BeakerIcon, BrainIcon } from './IconComponents';

interface VolumeEvaluationResultProps {
    result: VolumeEvaluationResultType | null;
    onSaveSummary: (summary: string) => void;
}

const ScoreBadge: React.FC<{ score: number }> = ({ score }) => {
    const getColor = () => {
        if (score >= 8) return 'bg-green-500/20 text-green-300 border-green-400/30';
        if (score >= 5) return 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30';
        return 'bg-red-500/20 text-red-300 border-red-400/30';
    };

    return (
        <div className={`px-3 py-1 text-sm font-bold rounded-full border ${getColor()}`}>
            {score}/10
        </div>
    );
};

const EvaluationSection: React.FC<{ title: string; data: VolumeEvaluationResultType[keyof Omit<VolumeEvaluationResultType, 'overall'>] }> = ({ title, data }) => {
    return (
        <div className="bg-gray-800/60 p-4 rounded-lg border border-gray-700/50">
            <div className="flex justify-between items-center mb-3">
                <h4 className="text-lg font-semibold text-gray-200">{title}</h4>
                <ScoreBadge score={data.score} />
            </div>
            <p className="text-gray-400 mb-3 italic">"{data.feedback}"</p>
            {data.examples && data.examples.length > 0 && (
                 <div>
                    <h5 className="font-semibold text-fuchsia-300/80 mb-2 text-sm">示例:</h5>
                    <ul className="list-disc list-inside space-y-2 text-gray-300/90 text-sm">
                        {data.examples.map((item, index) => (
                            <li key={index} className="pl-2 border-l-2 border-gray-700">{item}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};


const VolumeEvaluationResult: React.FC<VolumeEvaluationResultProps> = ({ result, onSaveSummary }) => {
    if (!result) {
        return (
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 flex flex-col items-center justify-center h-full text-center">
                <BeakerIcon className="w-16 h-16 text-fuchsia-500/50 mb-4" />
                <h3 className="text-xl font-bold text-gray-100">等待评估</h3>
                <p className="text-gray-400 mt-2">一旦您提交卷进行评估，结果将显示在此处。</p>
            </div>
        );
    }

    const handleSave = () => {
        onSaveSummary(result.overall.summary);
    };
    
    return (
        <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 h-full overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-2xl font-bold text-gray-100">卷评估结果</h2>
                 <button 
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-fuchsia-600/50 hover:bg-fuchsia-600 text-fuchsia-200 font-semibold py-2 px-3 rounded-md transition-colors duration-200 text-sm">
                     <BrainIcon className="w-4 h-4" />
                     存入世界维基
                 </button>
            </div>
            
             <div className="bg-fuchsia-900/30 p-5 rounded-lg border border-fuchsia-700/50 mb-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-fuchsia-300">总体评价</h3>
                    <ScoreBadge score={result.overall.score} />
                </div>
                <p className="text-fuchsia-200/90 italic mb-4">"{result.overall.feedback}"</p>
                 <div className="bg-gray-900/40 p-3 rounded-md mb-4">
                    <h5 className="font-semibold text-gray-300 mb-2">卷摘要</h5>
                    <p className="text-sm text-gray-400">{result.overall.summary}</p>
                 </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <h5 className="font-semibold text-green-300 mb-2">优点</h5>
                        <ul className="list-disc list-inside space-y-1 text-gray-300">
                           {result.overall.strengths.map((item, i) => <li key={`s-${i}`}>{item}</li>)}
                        </ul>
                    </div>
                    <div>
                         <h5 className="font-semibold text-yellow-300 mb-2">待改进</h5>
                         <ul className="list-disc list-inside space-y-1 text-gray-300">
                           {result.overall.weaknesses.map((item, i) => <li key={`w-${i}`}>{item}</li>)}
                        </ul>
                    </div>
                </div>
             </div>

            <div className="space-y-4">
                <EvaluationSection title="角色弧线" data={result.characterArcs} />
                <EvaluationSection title="情节结构" data={result.plotStructure} />
                <EvaluationSection title="主题一致性" data={result.thematicConsistency} />
                <EvaluationSection title="卷整体节奏" data={result.pacingAcrossVolume} />
            </div>
        </div>
    );
};

export default VolumeEvaluationResult;
