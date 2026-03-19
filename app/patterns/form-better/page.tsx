'use client';

import Link from 'next/link';
import { FormProvider, useFormContext } from './FormProvider';

function FormContent() {
  const { step, formData, setFormData, nextStep, prevStep, resetForm } = useFormContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('送信しました！: ' + JSON.stringify(formData));
    resetForm();
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <Link href="/" className="text-blue-500 hover:underline mb-4 inline-block">
        ← トップに戻る
      </Link>
      
      <h1 className="text-2xl font-bold mb-4">Better: Context API + SessionStorage</h1>
      
      <div className="bg-blue-50 text-blue-800 p-4 rounded-md mb-6 text-sm border border-blue-200">
        <strong>このパターンの特徴:</strong>
        <p className="mt-1">
          状態をProvider（Context）に切り出し、SessionStorageとの連携を追加しました。
          ページをリロード（再読み込み）しても、同じタブ内であれば状態が保持されます！
        </p>
      </div>

      <div className="mb-4 flex items-center justify-between pointer-events-none">
        <span className="text-sm font-semibold text-gray-700">Step {step} of 3</span>
        <div className="flex gap-1">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 w-8 rounded ${step >= s ? 'bg-blue-600' : 'bg-gray-200'}`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="border p-6 rounded-lg shadow-sm bg-white text-gray-800">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">基本情報</h2>
            <div>
              <label className="block text-sm font-medium mb-1">名前</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="山田 太郎"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">メールアドレス</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="taro@example.com"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">住所情報</h2>
            <div>
              <label className="block text-sm font-medium mb-1">住所</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="東京都渋谷区..."
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">確認画面</h2>
            <div className="space-y-2 bg-gray-50 p-4 rounded text-sm">
              <p><strong>名前:</strong> {formData.name || '（未入力）'}</p>
              <p><strong>メールアドレス:</strong> {formData.email || '（未入力）'}</p>
              <p><strong>住所:</strong> {formData.address || '（未入力）'}</p>
            </div>
            <p className="text-xs text-gray-500 mt-2">ブラウザをリロードしてもデータは残っていますか？</p>
          </div>
        )}

        <div className="flex justify-between mt-8 pt-4 border-t">
          {step > 1 ? (
            <button type="button" onClick={prevStep} className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition focus:outline-none focus:ring-2 focus:ring-gray-400">
              戻る
            </button>
          ) : (
            <button type="button" onClick={resetForm} className="text-sm text-red-500 hover:text-red-700 hover:underline">
              リセット
            </button>
          )}
          
          {step < 3 ? (
            <button type="button" onClick={nextStep} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500">
              次へ
            </button>
          ) : (
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition font-bold focus:outline-none focus:ring-2 focus:ring-green-500">
              送信する
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default function BetterFormPattern() {
  return (
    <FormProvider>
      <FormContent />
    </FormProvider>
  );
}
