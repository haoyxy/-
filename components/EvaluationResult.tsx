import React from 'react';
import { EvaluationResult as EvaluationResultType } from '../types';
import { BeakerIcon } from './IconComponents';

interface EvaluationResultProps {
    result: EvaluationResultType | null;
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

const EvaluationSection: React.FC<{ title: string; data: EvaluationResultType[keyof Omit<EvaluationResultType, 'overall'>] }> = ({ title, data }) => {
    return (
        <div className="bg-gray-800/60 p-4 rounded-lg border border-gray-700/50">
            <div className="flex justify-between items-center mb-3">
                <h4 className="text-lg font-semibold text-gray-200">{title}</h4>
                <ScoreBadge score={data.score} />
            </div>
            <p className="text-gray-400 mb-3 italic">"{data.feedback}"</p>
            {data.details && data.details.length > 0 && (
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                    {data.details.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            )}
        </div>
    );
};

const EvaluationResult: React.FC<EvaluationResultProps> = ({ result }) => {
    if (!result) {
        return (
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 flex flex-col items-center justify-center h-full text-center">
                <BeakerIcon className="w-16 h-16 text-fuchsia-500/50 mb-4" />
                <h3 className="text-xl font-bold text-gray-100">等待评估</h3>
                <p className="text-gray-400 mt-2">一旦您提交章节进行评估，结果将显示在此处。</p>
            </div>
        );
    }
    
    return (
        <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 h-full overflow-y-auto">
             <h2 className="text-2xl font-bold mb-4 text-gray-100">评估结果</h2>
            
             <div className="bg-fuchsia-900/30 p-5 rounded-lg border border-fuchsia-700/50 mb-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-fuchsia-300">总体评价</h3>
                    <ScoreBadge score={result.overall.score} />
                </div>
                <p className="text-fuchsia-200/90 italic mb-4">"{result.overall.feedback}"</p>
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
                <EvaluationSection title="一致性" data={result.consistency} />
                <EvaluationSection title="情节漏洞" data={result.plotHoles} />
                <EvaluationSection title="角色声音" data={result.characterVoice} />
                <EvaluationSection title="节奏" data={result.pacing} />
            </div>
        </div>
    );
};

export default EvaluationResult;
