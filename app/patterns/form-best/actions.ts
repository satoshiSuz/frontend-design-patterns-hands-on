'use server';

import { cookies } from 'next/headers';

export type FormDraft = {
  step: number;
  name: string;
  email: string;
  address: string;
};

const DRAFT_COOKIE_KEY = 'form_draft_best_pattern';

// サーバー側に下書きとして保存する（今回はCookieを用いたモックですが、本来はDB等への保存を想定）
export async function saveDraft(data: Partial<FormDraft>) {
  const cookieStore = await cookies();
  const existingCookie = cookieStore.get(DRAFT_COOKIE_KEY)?.value;
  
  const currentDraft: FormDraft = existingCookie 
    ? JSON.parse(existingCookie) 
    : { step: 1, name: '', email: '', address: '' };

  const newDraft = { ...currentDraft, ...data };
  
  // 1週間有効なCookieとして保存
  cookieStore.set(DRAFT_COOKIE_KEY, JSON.stringify(newDraft), {
    path: '/',
    maxAge: 60 * 60 * 24 * 7, 
  });

  // （通信遅延を表現するため少しだけ待つ）
  await new Promise(resolve => setTimeout(resolve, 300));

  return newDraft;
}

// フォームの送信処理（完了後に下書きを削除）
export async function submitForm(data: FormDraft) {
  // ここで実際のDB保存などを行う想定（dataを使用）
  console.log('Submitted data:', data);
  await new Promise(resolve => setTimeout(resolve, 800));

  const cookieStore = await cookies();
  cookieStore.delete(DRAFT_COOKIE_KEY);

  return { success: true };
}

// サーバーコンポーネントから初期下書きを取得するための関数
export async function getDraft(): Promise<FormDraft> {
  const cookieStore = await cookies();
  const existingCookie = cookieStore.get(DRAFT_COOKIE_KEY)?.value;
  
  if (existingCookie) {
    return JSON.parse(existingCookie) as FormDraft;
  }
  
  return {
    step: 1,
    name: '',
    email: '',
    address: '',
  };
}
