'use client';

import { useState } from 'react';
import { siteConfig } from '@/config';

/** Copies my address and says so for a moment. Without clipboard access it opens the mail app. */
export function useCopyEmail() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async (): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(siteConfig.owner.email);
    } catch {
      window.location.href = siteConfig.socials.email;
      return false;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
    return true;
  };

  return { copied, copyEmail };
}
