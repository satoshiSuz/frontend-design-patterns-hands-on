'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type FormData = {
  name: string;
  email: string;
  address: string;
};

type FormContextType = {
  step: number;
  formData: FormData;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  nextStep: () => void;
  prevStep: () => void;
  resetForm: () => void;
};

const defaultFormData: FormData = {
  name: '',
  email: '',
  address: '',
};

const FormContext = createContext<FormContextType | undefined>(undefined);

export function FormProvider({ children }: { children: React.ReactNode }) {
  // SSR対策として、最初はデフォルト値を入れる
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // クライアントサイドでマウントされた時にSessionStorageから復元
    // eslint-disable-next-line
    setIsMounted(true);
    const savedStep = sessionStorage.getItem('formStep');
    const savedData = sessionStorage.getItem('formData');
    
    if (savedStep) setStep(parseInt(savedStep, 10));
    if (savedData) setFormData(JSON.parse(savedData));
  }, []);

  // 状態が変わるたびにSessionStorageに保存 (マウント後のみ)
  useEffect(() => {
    if (isMounted) {
      sessionStorage.setItem('formStep', step.toString());
      sessionStorage.setItem('formData', JSON.stringify(formData));
    }
  }, [step, formData, isMounted]);

  const nextStep = () => {
    if (step < 3) setStep((prev) => prev + 1);
  };
  
  const prevStep = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const resetForm = () => {
    setStep(1);
    setFormData(defaultFormData);
    sessionStorage.removeItem('formStep');
    sessionStorage.removeItem('formData');
  };

  if (!isMounted) return null; // Hydrationエラー回避のため、マウントされるまで表示しない

  return (
    <FormContext.Provider value={{ step, formData, setStep, setFormData, nextStep, prevStep, resetForm }}>
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const context = useContext(FormContext);
  if (context === undefined) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
}
