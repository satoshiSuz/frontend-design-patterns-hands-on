import Link from 'next/link';
import { sampleFileSystem } from './data';
import { TreeNode } from './TreeNode';

export default function RecursiveTreePattern() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <Link href="/" className="text-green-600 hover:text-green-700 hover:underline mb-4 inline-block font-medium">
        ← トップに戻る
      </Link>

      <h1 className="text-3xl font-bold mb-6 text-gray-900 border-b pb-4">再帰的なコンポーネント (Recursive Component)</h1>

      <div className="bg-green-50 text-green-900 p-5 rounded-lg mb-8 text-sm shadow-sm border border-green-100">
        <h3 className="font-bold text-base mb-2">このパターンの特徴:</h3>
        <p className="mb-2">
          コンポーネントが自分自身を呼び出す（<code>&lt;TreeNode&gt;</code> の中で <code>&lt;TreeNode&gt;</code> を使う）ことで、
          <strong>階層（ネスト）の深さが分からないデータ構造</strong>を柔軟に描画できます。
        </p>
        <ul className="list-disc list-inside mt-2 ml-1 text-green-800 space-y-1">
          <li>ファイルシステムのツリービュー</li>
          <li>コメントへの返信（ネストされたスレッド）</li>
          <li>多階層のナビゲーションメニュー</li>
        </ul>
        <p className="mt-2 text-green-700 opacity-90 text-xs">※ フォルダ（📁）をクリックして開閉する動きを試してみてください。</p>
      </div>

      <div className="bg-white border rounded-xl shadow-sm overflow-hidden text-gray-800 font-sans">
        <div className="bg-gray-100 border-b px-4 py-3 font-semibold text-gray-700 flex items-center gap-2">
          <span className="text-lg">💻</span> エクスプローラー風ツリー
        </div>
        
        <div className="p-4 bg-gray-50/50 min-h-75">
          {sampleFileSystem.map((node, index) => (
            <TreeNode key={`${node.name}-${index}`} node={node} />
          ))}
        </div>
      </div>
    </div>
  );
}
