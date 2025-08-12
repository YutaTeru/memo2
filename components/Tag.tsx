
import React from 'react';
import { Tag as TagIcon } from 'lucide-react';

interface TagProps {
  label: string;
}

const Tag: React.FC<TagProps> = ({ label }) => {
  return (
    <div className="flex items-center bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium px-2.5 py-1 rounded-full">
      <TagIcon className="w-3 h-3 mr-1" />
      {label}
    </div>
  );
};

export default Tag;
