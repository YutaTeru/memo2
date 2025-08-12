
import React from 'react';
import { Memo } from '../types';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MemoViewProps {
  memo: Memo;
  onBack: () => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const MemoView: React.FC<MemoViewProps> = ({ memo, onBack, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ja-JP', { dateStyle: 'medium', timeStyle: 'short' });
  };
  
  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-800">
      <header className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800 z-10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="flex-1" />
        <button onClick={() => onEdit(memo.id)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
          <Edit className="h-6 w-6 text-blue-600 dark:text-blue-400" />
        </button>
        <button onClick={() => onDelete(memo.id)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 ml-2">
          <Trash2 className="h-6 w-6 text-red-500" />
        </button>
      </header>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">{memo.title}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">最終更新: {formatDate(memo.updatedAt)}</p>
        </div>
        
        <article className="prose prose-lg dark:prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{memo.content}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
};

export default MemoView;
