'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FormDraft, saveDraft, submitForm } from './actions';

export default function BestFormClient({ initialDraft }: { initialDraft: FormDraft }) {
  const [draft, setDraft] = useState<FormDraft>(initialDraft);
  const [isSaving, setIsSaving] = useState(false);

  const nextStep = async () => {
    if (draft.step < 3) {
      setIsSaving(true);
      const nextDraft = { ...draft, step: draft.step + 1 };
      // サーバーを正として状態を更新
      const savedDraft = await saveDraft(nextDraft);
      setDraft(savedDraft);
      setIsSaving(false);
    }
  };
  
  const prevStep = async () => {
    if (draft.step > 1) {
      setIsSaving(true);
      const prevDraft = { ...draft, step: draft.step - 1 };
      const savedDraft = await saveDraft(prevDraft);
      setDraft(savedDraft);
      setIsSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // ユーザー入力のレスポンスのためにローカル状態だけは即時更新する（オプティミスティックUIなどとも呼ぶ）
    setDraft({ ...draft, [e.target.name]: e.target.value });
  };

  const handleBlur = async () => {
    // フィールドからフォーカスが外れたタイミングで裏側でサーバーへ同期保存（オートセーブ）
    setIsSaving(true);
    const savedDraft = await saveDraft(draft);
    setDraft(savedDraft);
    setIsSaving(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await submitForm(draft);
    alert('サーバーへ送信を完了し、下書きを破棄しました！');
    setDraft({ step: 1, name: '', email: '', address: '' });
    setIsSaving(false);
  };

  const resetLocal = async () => {
    setIsSaving(true);
    const resetDraft = { step: 1, name: '', email: '', address: '' };
    const saved = await saveDraft(resetDraft);
    setDraft(saved);
    setIsSaving(false);
  };

  return (
    <div className="p-8 max-w-md mx-auto relative">
      <Link href="/" className="text-blue-500 hover:underline mb-4 inline-block">
        ← トップに戻る
      </Link>
      
      <h1 className="text-2xl font-bold mb-4">Best: API下書き保存</h1>
      
      <div className="bg-green-50 text-green-800 p-4 rounded-md mb-6 text-sm border border-green-200">
        <strong>このパターンの特徴:</strong>
        <p className="mt-1">
          Server Actions（API通信）を用いて、入力の都度やステップ移動ごとにサーバー側に状態を委譲（同期）しています。<br/>
          ブラウザを強制終了しても、異なるデバイスでログインし直してもデータが復元できるもっとも堅牢な設計です。
        </p>
      </div>

      <div className="mb-4 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-700">Step {draft.step} of 3</span>
          {isSaving && <span className="text-xs text-gray-400 animate-pulse">サーバー保存中...</span>}
        </div>
        <div className="flex gap-1">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 w-8 rounded transition-colors ${draft.step >= s ? 'bg-green-600' : 'bg-gray-200'}`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="border p-6 rounded-lg shadow-sm bg-white text-gray-800">
        {draft.step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">基本情報</h2>
            <div>
              <label className="block text-sm font-medium mb-1">名前</label>
              <input
                type="text"
                name="name"
                value={draft.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="山田 太郎"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">メールアドレス</label>
              <input
                type="email"
                name="email"
                value={draft.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="taro@example.com"
              />
            </div>
          </div>
        )}

        {draft.step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">住所情報</h2>
            <div>
              <label className="block text-sm font-medium mb-1">住所</label>
              <input
                type="text"
                name="address"
                value={draft.address}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="東京都渋谷区..."
              />
            </div>
          </div>
        )}

        {draft.step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">確認画面</h2>
            <div className="space-y-2 bg-gray-50 p-4 rounded text-sm">
              <p><strong>名前:</strong> {draft.name || '（未入力）'}</p>
              <p><strong>メールアドレス:</strong> {draft.email || '（未入力）'}</p>
              <p><strong>住所:</strong> {draft.address || '（未入力）'}</p>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8 pt-4 border-t">
          {draft.step > 1 ? (
            <button 
              type="button" 
              onClick={prevStep} 
              disabled={isSaving}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition disabled:opacity-50"
            >
              戻る
            </button>
          ) : (
            <button type="button" onClick={resetLocal} disabled={isSaving} className="text-sm text-red-500 hover:text-red-700 hover:underline disabled:opacity-50">
              サーバーリセット
            </button>
          )}
          
          {draft.step < 3 ? (
            <button 
              type="button" 
              onClick={nextStep}
              disabled={isSaving}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition disabled:opacity-50"
            >
              次へ
            </button>
          ) : (
            <button 
              type="submit" 
              disabled={isSaving}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-bold disabled:opacity-50"
            >
              {isSaving ? '送信中...' : '送信する'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
