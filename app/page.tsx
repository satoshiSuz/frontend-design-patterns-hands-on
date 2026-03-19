import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-white min-h-screen p-8 text-gray-900">
      <main className="max-w-3xl mx-auto space-y-12">
        <header className="border-b pb-6">
          <h1 className="text-3xl font-bold text-gray-900">フロントエンドデザインパターン 勉強会</h1>
          <p className="mt-2 text-gray-600">責務とステートの定義・ロジックとビューの分離 ハンズオン</p>
        </header>
        
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">1</span>
            <h2 className="text-2xl font-semibold text-gray-800">ステップのある入力フォームの実装</h2>
          </div>
          <p className="text-sm text-gray-600 pl-11">
            フォームの入力状態（ステート）をどこで管理するかの変遷を見ていきます。
          </p>

          <ul className="pl-11 space-y-4">
            <li>
              <Link 
                href="/patterns/form-bad" 
                className="block p-4 border rounded-lg hover:border-blue-400 hover:bg-blue-50 transition"
              >
                <div className="font-semibold text-blue-600">Bad: useStateのみの管理</div>
                <div className="text-sm text-gray-500 mt-1">巨大なコンポーネントの中で管理。ブラウザリロードでデータが消えてしまう問題があります。</div>
              </Link>
            </li>
            <li>
              <Link 
                href="/patterns/form-better" 
                className="block p-4 border rounded-lg hover:border-blue-400 hover:bg-blue-50 transition"
              >
                <div className="font-semibold text-blue-600">Better: Context API / SessionStorage</div>
                <div className="text-sm text-gray-500 mt-1">状態を外側に持ち、リロードに耐えうる（タブ内の一時保存）設計。</div>
              </Link>
            </li>
            <li>
              <Link 
                href="/patterns/form-best" 
                className="block p-4 border rounded-lg hover:border-blue-400 hover:bg-blue-50 transition"
              >
                <div className="font-semibold text-blue-600">Best: API下書き保存</div>
                <div className="text-sm text-gray-500 mt-1">サーバーへの状態委譲。もっとも堅牢な状態管理。</div>
              </Link>
            </li>
          </ul>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600 font-bold">2</span>
            <h2 className="text-2xl font-semibold text-gray-800">再帰的なコンポーネント</h2>
          </div>
          
          <ul className="pl-11 space-y-4">
            <li>
              <Link 
                href="/patterns/recursive"
                className="block p-4 border rounded-lg hover:border-green-400 hover:bg-green-50 transition"
              >
                <div className="font-semibold text-green-600">TreeNodeの自己呼び出し</div>
                <div className="text-sm text-gray-500 mt-1">階層構造が不明瞭なデータ（ファイルツリーなど）の描画。</div>
              </Link>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}

