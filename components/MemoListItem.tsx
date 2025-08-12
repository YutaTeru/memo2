
import React from 'react';
import { Memo } from '../types';

interface MemoListItemProps {
  memo: Memo;
  onSelectMemo: (id: string) => void;
}

const MemoListItem: React.FC<MemoListItemProps> = ({ memo, onSelectMemo }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getContentPreview = (content: string): string => {
    const lines = content.trim().split('\n');
    if (lines.length > 1) {
      return lines.slice(1).join(' ').trim();
    }
    return '追加のコンテンツはありません';
  };

  return (
    <div
      onClick={() => onSelectMemo(memo.id)}
      className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-transparent hover:border-blue-500 dark:hover:border-blue-400"
    >
      <h3 className="font-semibold text-lg truncate text-gray-900 dark:text-white">{memo.title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 truncate">
        {getContentPreview(memo.content)}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-right">{formatDate(memo.updatedAt)}</p>
    </div>
  );
};

export default MemoListItem;
