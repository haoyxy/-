import React, { useState, useRef } from 'react';
import { UploadIcon, CheckCircleIcon } from './IconComponents';

interface KnowledgeBaseUploaderProps {
    title: string;
    description: string;
    content: string;
    onContentChange: (content: string) => void;
    icon: React.ReactNode;
}

const KnowledgeBaseUploader: React.FC<KnowledgeBaseUploaderProps> = ({ title, description, content, onContentChange, icon }) => {
    const [fileName, setFileName] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const fileContent = e.target?.result as string;
                onContentChange(fileContent);
                setFileName(file.name);
            };
            reader.readAsText(file);
        }
    };

    const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        onContentChange(event.target.value);
        if (fileName) {
            setFileName(null);
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };
    
    const buttonText = () => {
        if (fileName) return `已上传: ${fileName}`;
        if (content) return '上传文件以覆盖';
        return '上传文件';
    };

    const buttonIcon = fileName ? <CheckCircleIcon className="w-5 h-5" /> : <UploadIcon className="w-5 h-5" />;
    
    const buttonClasses = fileName 
        ? "bg-green-800/80 hover:bg-green-700/80 text-green-300" 
        : "bg-fuchsia-600 hover:bg-fuchsia-700 text-white";


    return (
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50 flex flex-col items-start h-full">
            <div className="flex items-center gap-3 text-fuchsia-400">
                {icon}
                <h3 className="text-lg font-semibold text-gray-100">{title}</h3>
            </div>
            <p className="text-sm text-gray-400 mt-2 mb-3">{description}</p>
            
            <textarea
                value={content}
                onChange={handleTextChange}
                placeholder={`在此处粘贴您的${title}...`}
                className="w-full flex-grow bg-gray-900/70 border border-gray-700 rounded-md p-3 text-gray-200 font-serif leading-relaxed focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition-colors duration-200 resize-none"
                aria-label={`${title} content`}
            />

            <input
                type="file"
                accept=".txt,.md,.text"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
            />
             <div className="w-full mt-3">
                <button
                    onClick={handleButtonClick}
                    className={`w-full flex items-center justify-center gap-2 font-medium py-2 px-4 rounded-md transition-colors duration-200 ${buttonClasses}`}
                >
                    {buttonIcon}
                    <span className="truncate">{buttonText()}</span>
                </button>
            </div>
        </div>
    );
};

export default KnowledgeBaseUploader;