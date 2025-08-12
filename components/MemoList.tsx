
import React from 'react';
import { Memo } from '../types';
import MemoListItem from './MemoListItem';
import { FileText } from 'lucide-react';

interface MemoListProps {
  memos: Memo[];
  onSelectMemo: (id: string) => void;
}

const MemoList: React.FC<MemoListProps> = ({ memos, onSelectMemo }) => {
  if (memos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-150px)] text-center text-gray-500 dark:text-gray-400">
        <FileText className="w-24 h-24 mb-4" />
        <h2 className="text-2xl font-semibold">メモがありません</h2>
        <p className="mt-2">右下の「+」ボタンから新しいメモを作成しましょう。</p>
      </div>
    );
  }

  return (
    <div className="p-2 space-y-2">
      {memos.map(memo => (
        <MemoListItem key={memo.id} memo={memo} onSelectMemo={onSelectMemo} />
      ))}
    </div>
  );
};

export default MemoList;
