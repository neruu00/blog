'use client';

import { useEffect } from 'react';

import EditorActions from '@/components/editor/EditorActions';
import PostTitleInput from '@/components/editor/PostTitleInput';
import TagInputField from '@/components/editor/TagInputField';
import TiptapEditor from '@/components/editor/TiptapEditor';
import { useDraft, type DraftInitialData } from '@/hooks/useDraft';
import { usePostSubmit } from '@/hooks/usePostSubmit';
import { useEditorStore } from '@/stores/useEditorStore';
import type { SeriesOption } from '@/types/series.type';

interface PostEditorProps {
  mode: 'create' | 'edit';
  initialData?: DraftInitialData;
  postId?: string;
  /** 시리즈 다이얼로그의 선택지 */
  seriesOptions: SeriesOption[];
  onSubmit: (
    formData: FormData,
  ) => Promise<{ success: boolean; data?: { postId?: string }; error?: string }>;
}

export default function PostEditor({
  mode,
  initialData,
  postId,
  seriesOptions,
  onSubmit,
}: PostEditorProps) {
  const { tags, setTags, content, setContent, isSubmitting, editorKey, setInitialData, reset } =
    useEditorStore();

  useEffect(() => {
    setInitialData(initialData || {});
    return () => reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { handleManualSave, isChanged, DRAFT_KEY } = useDraft({
    mode,
    postId,
    initialData,
  });

  const { handleSubmit, handleBack } = usePostSubmit({
    mode,
    postId,
    DRAFT_KEY,
    isChanged,
    onSubmit,
  });

  return (
    <main className="min-h-screen px-gutter py-block pb-24 font-sans">
      <form onSubmit={handleSubmit}>
        <PostTitleInput mode={mode} seriesOptions={seriesOptions} postId={postId} />

        <div className="mx-auto w-full max-w-4xl space-y-group">
          <TagInputField tags={tags} onChange={setTags} />
          <TiptapEditor key={editorKey} content={content} onChange={setContent} />
        </div>

        <EditorActions
          mode={mode}
          isSubmitting={isSubmitting}
          onBack={handleBack}
          onSaveDraft={handleManualSave}
        />
      </form>
    </main>
  );
}
