import React from 'react';
import { SparklesIcon } from './IconComponents';

interface VolumeEditorProps {
    volumeText: string;
    setVolumeText: (text: string) => void;
    onEvaluate: () => void;
    isLoading: boolean;
    isReady: boolean;
}

const VolumeEditor: React.FC<VolumeEditorProps> = ({ volumeText, setVolumeText, onEvaluate, isLoading, isReady }) => {
    return (
        <div className="bg-gray-800/50 rounded-lg p-6 flex flex-col h-full border border-gray-700/50">
            <h2 className="text-2xl font-bold mb-4 text-gray-100">待评估卷</h2>
            <textarea
                value={volumeText}
                onChange={(e) => setVolumeText(e.target.value)}
                placeholder="在此处粘贴您的整个卷的文本... 为获得最佳效果，请确保先上传您的知识库。"
                className="w-full flex-grow bg-gray-900/70 border border-gray-700 rounded-md p-4 text-gray-200 font-serif leading-relaxed focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors duration-200 resize-none"
                style={{minHeight: '300px'}}
                disabled={!isReady}
            />
            <button
                onClick={onEvaluate}
                disabled={isLoading || !volumeText.trim() || !isReady}
                className="mt-4 w-full flex items-center justify-center gap-2 bg-fuchsia-600 hover:bg-fuchsia-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition-all duration-200"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        评估中...
                    </>
                ) : (
                    <>
                        <SparklesIcon className="w-5 h-5" />
                        <span>评估卷</span>
                    </>
                )}
            </button>
            {!isReady && <p className="text-center text-xs text-yellow-400 mt-2">请至少提供“设定”或“总大纲”以启用评估。</p>}
        </div>
    );
};

export default VolumeEditor;
