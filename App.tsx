
import React, { useState } from 'react';
import { Memo } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import MemoList from './components/MemoList';
import MemoEditor from './components/MemoEditor';
import MemoView from './components/MemoView';
import FloatingActionButton from './components/FloatingActionButton';

type ViewMode = 'list' | 'view' | 'edit';

const App: React.FC = () => {
  const [memos, setMemos] = useLocalStorage<Memo[]>('memos', []);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedMemoId, setSelectedMemoId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const selectedMemo = memos.find(memo => memo.id === selectedMemoId) || null;

  const handleSelectMemo = (id: string) => {
    setSelectedMemoId(id);
    setViewMode('view');
  };

  const handleNewMemo = () => {
    setSelectedMemoId(null);
    setViewMode('edit');
  };

  const handleEditMemo = (id: string) => {
    setSelectedMemoId(id);
    setViewMode('edit');
  };

  const handleSaveMemo = (content: string) => {
    if (!content.trim()) return;
    
    const now = new Date().toISOString();
    const title = content.trim().split('\n')[0] || '無題のメモ';

    if (selectedMemoId) {
      // Update existing memo
      setMemos(prevMemos =>
        prevMemos.map(memo =>
          memo.id === selectedMemoId
            ? { ...memo, content, title, updatedAt: now }
            : memo
        )
      );
    } else {
      // Create new memo
      const newMemo: Memo = {
        id: crypto.randomUUID(),
        title,
        content,
        createdAt: now,
        updatedAt: now,
      };
      setMemos(prevMemos => [newMemo, ...prevMemos]);
      setSelectedMemoId(newMemo.id);
    }
    setViewMode('view');
  };

  const handleDeleteMemo = (id: string) => {
    if (window.confirm("このメモを本当に削除しますか？")) {
      setMemos(prevMemos => prevMemos.filter(memo => memo.id !== id));
      setViewMode('list');
      setSelectedMemoId(null);
    }
  };

  const handleBack = () => {
    setViewMode('list');
    setSelectedMemoId(null);
  };
  
  const filteredMemos = memos.filter(memo => 
    memo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    memo.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-screen font-sans antialiased text-gray-800 dark:text-gray-200">
      <Header onSearch={setSearchTerm} />
      <main className="flex-1 overflow-y-auto relative">
        <div className={`transition-transform duration-300 ease-in-out ${viewMode !== 'list' ? '-translate-x-full' : 'translate-x-0'}`}>
          <MemoList memos={filteredMemos} onSelectMemo={handleSelectMemo} />
          <FloatingActionButton onClick={handleNewMemo} />
        </div>
        
        <div className={`absolute inset-0 transition-transform duration-300 ease-in-out ${viewMode === 'list' ? 'translate-x-full' : 'translate-x-0'}`}>
          {viewMode === 'view' && selectedMemo && (
            <MemoView memo={selectedMemo} onBack={handleBack} onEdit={handleEditMemo} onDelete={handleDeleteMemo} />
          )}
          {viewMode === 'edit' && (
            <MemoEditor
              memo={selectedMemo}
              onSave={handleSaveMemo}
              onCancel={selectedMemo ? () => setViewMode('view') : handleBack}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
