"use client";
import React from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useOnboardingStore } from '@/context/OnboardingContext';

export function NavBar() {
  const { step } = useOnboardingStore();
  return (
    <div className="absolute top-4 right-4 flex items-center gap-2 z-50">
      {step === 1 && <LanguageSwitcher />}
      {/* Theme Toggle */}
      <ThemeToggle />
    </div>
  );
}
