import React, { useState } from 'react';
import { WorldWiki, WikiListItem } from '../types';
import KnowledgeBaseUploader from '../components/KnowledgeBaseUploader';
import { 
    BookOpenIcon, 
    DocumentTextIcon, 
    PlusCircleIcon, 
    TrashIcon, 
    BeakerIcon,
    BrainIcon,
} from '../components/IconComponents';

interface WorldWikiPageProps {
    worldWiki: WorldWiki;
    setWorldWiki: React.Dispatch<React.SetStateAction<WorldWiki>>;
}

interface WikiListManagerProps {
    title: string;
    description: string;
    items: WikiListItem[];
    setItems: (items: WikiListItem[]) => void;
    icon: React.ReactNode;
    placeholder: string;
}

const WikiListManager: React.FC<WikiListManagerProps> = ({ title, description, items, setItems, icon, placeholder }) => {
    const [newItemContent, setNewItemContent] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingContent, setEditingContent] = useState('');

    const handleAddItem = () => {
        if (!newItemContent.trim()) return;
        const newItem: WikiListItem = {
            id: Date.now().toString(),
            content: newItemContent.trim(),
        };
        setItems([...items, newItem]);
        setNewItemContent('');
    };

    const handleDeleteItem = (id: string) => {
        setItems(items.filter(item => item.id !== id));
    };

    const handleStartEditing = (item: WikiListItem) => {
        setEditingId(item.id);
        setEditingContent(item.content);
    };

    const handleCancelEditing = () => {
        setEditingId(null);
        setEditingContent('');
    };

    const handleSaveEditing = (id: string) => {
        if (!editingContent.trim()) return;
        setItems(items.map(item => item.id === id ? { ...item, content: editingContent.trim() } : item));
        handleCancelEditing();
    };

    return (
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50 flex flex-col h-full">
            <div className="flex items-center gap-3 text-fuchsia-400">
                {icon}
                <h3 className="text-lg font-semibold text-gray-100">{title}</h3>
            </div>
            <p className="text-sm text-gray-400 mt-2 mb-3">{description}</p>
            
            <div className="flex-grow space-y-2 overflow-y-auto pr-2 -mr-2">
                {items.length > 0 ? (
                    items.map(item => (
                        <div key={item.id} className="bg-gray-900/60 p-2 rounded-md group flex items-center justify-between gap-2">
                            {editingId === item.id ? (
                                <textarea
                                    value={editingContent}
                                    onChange={(e) => setEditingContent(e.target.value)}
                                    className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-sm text-gray-200 focus:ring-1 focus:ring-fuchsia-500"
                                    rows={2}
                                />
                            ) : (
                                <p className="text-gray-300 text-sm flex-grow">{item.content}</p>
                            )}
                            
                            <div className="flex items-center flex-shrink-0">
                                {editingId === item.id ? (
                                    <>
                                        <button onClick={() => handleSaveEditing(item.id)} className="text-green-400 hover:text-green-300 p-1">Save</button>
                                        <button onClick={handleCancelEditing} className="text-gray-400 hover:text-gray-300 p-1">Cancel</button>
                                    </>
                                ) : (
                                     <>
                                        <button onClick={() => handleStartEditing(item)} className="text-gray-400 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity p-1">Edit</button>
                                        <button onClick={() => handleDeleteItem(item.id)} className="text-red-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1">
                                            <TrashIcon className="w-4 h-4" />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-sm italic text-center py-4">No items yet.</p>
                )}
            </div>

            <div className="mt-3 flex gap-2">
                <input
                    type="text"
                    value={newItemContent}
                    onChange={(e) => setNewItemContent(e.target.value)}
                    placeholder={placeholder}
                    className="flex-grow bg-gray-900/70 border border-gray-700 rounded-md p-2 text-gray-200 focus:ring-1 focus:ring-fuchsia-500"
                    onKeyDown={(e) => e.key === 'Enter' && handleAddItem()}
                />
                <button
                    onClick={handleAddItem}
                    className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white p-2 rounded-md disabled:bg-gray-600"
                    disabled={!newItemContent.trim()}
                >
                    <PlusCircleIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

const WorldWikiPage: React.FC<WorldWikiPageProps> = ({ worldWiki, setWorldWiki }) => {
    
    const updateList = (key: keyof WorldWiki, items: WikiListItem[]) => {
        setWorldWiki(prev => ({ ...prev, [key]: items }));
    };

    return (
        <div className="space-y-8">
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 text-center">
                 <h2 className="text-2xl font-bold mb-2 text-gray-100">世界维基 (World Wiki)</h2>
                 <p className="text-gray-400">
                    这是您小说的“真理之源”。AI将参考这里的所有信息来评估您的章节和卷。
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <KnowledgeBaseUploader
                    title="核心设定"
                    description="世界观、魔法系统、科技水平、地理、文化等基础设定。"
                    content={worldWiki.coreSetting}
                    onContentChange={(content) => setWorldWiki(prev => ({...prev, coreSetting: content}))}
                    icon={<BookOpenIcon className="w-6 h-6" />}
                />
                 <KnowledgeBaseUploader
                    title="作者意图与主题核心"
                    description="您希望通过这个故事表达什么？核心主题、象征意义、情绪基调等。"
                    content={worldWiki.authorIntent}
                    onContentChange={(content) => setWorldWiki(prev => ({...prev, authorIntent: content}))}
                    icon={<BeakerIcon className="w-6 h-6" />}
                />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6" style={{ minHeight: '400px' }}>
                <WikiListManager
                    title="角色档案"
                    description="主要角色的姓名、背景、性格、动机、能力、关键关系等。"
                    items={worldWiki.characterDossiers}
                    setItems={(items) => updateList('characterDossiers', items)}
                    icon={<BrainIcon className="w-6 h-6" />}
                    placeholder="添加新角色档案..."
                />
                 <WikiListManager
                    title="时间线"
                    description="故事中的关键事件，按时间顺序排列。"
                    items={worldWiki.timeline}
                    setItems={(items) => updateList('timeline', items)}
                    icon={<DocumentTextIcon className="w-6 h-6" />}
                    placeholder="添加新时间线事件..."
                />
                <WikiListManager
                    title="未解之谜/伏笔"
                    description="您有意设置的、尚未揭示的谜团或线索。"
                    items={worldWiki.unresolvedForeshadowing}
                    setItems={(items) => updateList('unresolvedForeshadowing', items)}
                    icon={<DocumentTextIcon className="w-6 h-6" />}
                    placeholder="添加新伏笔..."
                />
                <WikiListManager
                    title="卷摘要"
                    description="之前各卷的情节摘要。在评估新卷时会自动添加。"
                    items={worldWiki.volumeSummaries}
                    setItems={(items) => updateList('volumeSummaries', items)}
                    icon={<BookOpenIcon className="w-6 h-6" />}
                    placeholder="添加卷摘要..."
                />
            </div>
        </div>
    );
};

export default WorldWikiPage;
