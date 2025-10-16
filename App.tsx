import React, { useState } from 'react';
import ChapterEvaluationPage from './pages/ChapterEvaluationPage';
import VolumeEvaluationPage from './pages/VolumeEvaluationPage';
import WorldWikiPage from './pages/WorldWikiPage';
import { BeakerIcon, BookOpenIcon, DocumentTextIcon, BrainIcon } from './components/IconComponents';
import { WorldWiki } from './types';

type Tab = 'chapter' | 'volume' | 'wiki';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('wiki');
    const [worldWiki, setWorldWiki] = useState<WorldWiki>({
        coreSetting: '',
        characterDossiers: [],
        timeline: [],
        unresolvedForeshadowing: [],
        volumeSummaries: [],
        authorIntent: '',
    });

    const renderContent = () => {
        switch (activeTab) {
            case 'chapter':
                return <ChapterEvaluationPage worldWiki={worldWiki} setWorldWiki={setWorldWiki} />;
            case 'volume':
                return <VolumeEvaluationPage worldWiki={worldWiki} setWorldWiki={setWorldWiki} />;
            case 'wiki':
                return <WorldWikiPage worldWiki={worldWiki} setWorldWiki={setWorldWiki} />;
            default:
                return null;
        }
    };

    const TabButton: React.FC<{tabName: Tab, label: string, icon: React.ReactNode}> = ({ tabName, label, icon }) => {
        const isActive = activeTab === tabName;
        return (
             <button
                onClick={() => setActiveTab(tabName)}
                className={`flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-fuchsia-500
                    ${isActive 
                        ? 'bg-fuchsia-600 text-white' 
                        : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                    }`}
            >
                {icon}
                {label}
            </button>
        )
    }

    return (
        <div className="bg-gray-900 min-h-screen text-gray-200 font-sans">
            <div className="container mx-auto p-4 md:p-8">
                <header className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-500">
                        AI小说编辑器助手
                    </h1>
                    <p className="text-gray-400 mt-2 text-lg">
                        一个拥有长期记忆的、专为长篇小说设计的创作伙伴。
                    </p>
                </header>

                <nav className="flex justify-center items-center mb-8 bg-gray-800/60 p-2 rounded-lg border border-gray-700/50 backdrop-blur-sm sticky top-4 z-10">
                    <div className="flex space-x-2">
                       <TabButton tabName="wiki" label="管理世界维基" icon={<BrainIcon className="w-5 h-5"/>} />
                       <TabButton tabName="chapter" label="章节评估" icon={<DocumentTextIcon className="w-5 h-5"/>} />
                       <TabButton tabName="volume" label="卷评估" icon={<BookOpenIcon className="w-5 h-5"/>} />
                    </div>
                </nav>

                <main>
                    {renderContent()}
                </main>
                 <footer className="text-center mt-12 text-gray-500 text-sm">
                    <p>由 Google Gemini API 强力驱动</p>
                </footer>
            </div>
        </div>
    );
};

export default App;
