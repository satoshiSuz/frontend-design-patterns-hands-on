import { getDraft } from './actions';
import BestFormClient from './BestFormClient';

export default async function BestFormPatternPage() {
  // サーバーコンポーネントとして、最初にサーバー側にある最新の下書きを取得する
  const initialDraft = await getDraft();

  return (
    <BestFormClient initialDraft={initialDraft} />
  );
}
