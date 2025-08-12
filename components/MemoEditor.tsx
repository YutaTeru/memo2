
import React, { useState } from 'react';
import { Memo } from '../types';
import { Save } from 'lucide-react';

interface MemoEditorProps {
  memo: Memo | null;
  onSave: (content: string) => void;
  onCancel: () => void;
}

const MemoEditor: React.FC<MemoEditorProps> = ({ memo, onSave, onCancel }) => {
  const [content, setContent] = useState(memo?.content || '');

  const handleSave = () => {
    if (content.trim()) {
      onSave(content);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-800">
      <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <button onClick={onCancel} className="px-4 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
          キャンセル
        </button>
        <h2 className="font-semibold text-lg">{memo ? 'メモを編集' : '新しいメモ'}</h2>
        <button
          onClick={handleSave}
          className="px-4 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-blue-300 dark:disabled:bg-blue-800 disabled:cursor-not-allowed flex items-center gap-2"
          disabled={!content.trim()}
        >
          <Save className="h-5 w-5" />
          保存
        </button>
      </header>
      <div className="flex-1 p-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="1行目がタイトルになります。Markdownが使えます。"
          className="w-full h-full p-2 text-lg bg-transparent resize-none focus:outline-none leading-relaxed"
          autoFocus
        />
      </div>
    </div>
  );
};

export default MemoEditor;
