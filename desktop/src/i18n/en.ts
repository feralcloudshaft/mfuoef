// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { chartEn } from './slices/chart';
import { reviewEn } from './slices/review';
import { shellEn } from './slices/shell';
import { trainEn } from './slices/train';
import { watchEn } from './slices/watch';
import type { TranslationKey } from './zh';

export const en: Record<TranslationKey, string> = {
  ...shellEn,
  ...chartEn,
  ...watchEn,
  ...reviewEn,
  ...trainEn,
};
