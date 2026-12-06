'use client';

import { X } from 'lucide-react';
import { useState } from 'react';

import Input from '@/components/ui/Input';
import { TAG_DICTIONARY } from '@/lib/constants/tags';

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
}

export default function TagInputField({ tags, onChange }: TagInputProps) {
  const [tagInput, setTagInput] = useState('');
  const [isTagFocused, setIsTagFocused] = useState(false);

  const suggestions =
    tagInput.trim() === ''
      ? TAG_DICTIONARY.filter((tag) => !tags.includes(tag.name))
      : TAG_DICTIONARY.filter((tag) => {
          if (tags.includes(tag.name)) return false;

          const searchTarget = tagInput.toLowerCase().trim();
          const matchName = tag.name.toLowerCase().includes(searchTarget);
          const matchKeyword = tag.keywords.some((keyword) => keyword.includes(searchTarget));

          return matchName || matchKeyword;
        });

  const addTag = (input: string) => {
    const exactMatch = TAG_DICTIONARY.find((t) => {
      const isNameMatch = t.name.toLowerCase() === input.trim().toLowerCase();
      const isKeywordMatch = t.keywords.includes(input.trim());
      return isNameMatch || isKeywordMatch;
    });

    if (exactMatch && !tags.includes(exactMatch.name)) {
      onChange([...tags, exactMatch.name]);
      setTagInput('');
    }
  };

  const handleEnter = () => {
    if (tagInput.trim() && suggestions.length > 0) {
      addTag(suggestions[0].name);
    } else {
      addTag(tagInput);
    }
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Backspace' && tagInput === '' && tags.length > 0) {
      onChange(tags.slice(0, -1));
    }
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="relative mx-auto flex w-full max-w-4xl flex-wrap items-center gap-2 border-b border-divider pb-3">
      {tags.map((tag) => (
        <span
          key={tag}
          className="flex items-center gap-1.5 rounded-full bg-accent-soft py-1.5 pr-2 pl-3 text-sm font-medium text-accent-text transition-colors"
        >
          {tag}
          <button
            type="button"
            aria-label={`${tag} 태그 삭제`}
            onClick={() => removeTag(tag)}
            className="rounded-full p-0.5 hover:bg-selected hover:text-selected-text"
          >
            <X className="size-3.5" />
          </button>
        </span>
      ))}

      <Input
        variant="bare"
        aria-label="태그"
        placeholder={tags.length === 0 ? '태그를 입력하고 Enter를 누르세요' : ''}
        value={tagInput}
        onChange={(e) => setTagInput(e.target.value)}
        onEnter={handleEnter}
        onKeyDown={handleTagKeyDown}
        onFocus={() => setIsTagFocused(true)}
        onBlur={() => setIsTagFocused(false)}
        className="min-w-50 flex-1 text-sm text-fg"
      />

      {isTagFocused && suggestions.length > 0 && (
        <ul className="absolute top-full left-0 z-50 mt-2 max-h-48 w-64 overflow-y-auto rounded-surface border border-border bg-surface p-1 shadow-float">
          {suggestions.map((tagObj) => (
            <li
              key={tagObj.name}
              onMouseDown={(e) => {
                e.preventDefault();
                addTag(tagObj.name);
              }}
              className="cursor-pointer rounded-control px-3 py-2 text-sm text-fg transition-colors hover:bg-accent-soft hover:text-accent-text"
            >
              <span className="font-semibold">{tagObj.name}</span>
              {tagObj.keywords.length > 0 && (
                <span className="ml-2 text-xs text-fg-muted">({tagObj.keywords[0]})</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
