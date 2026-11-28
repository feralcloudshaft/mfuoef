// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { chartZh } from './slices/chart';
import { reviewZh } from './slices/review';
import { shellZh } from './slices/shell';
import { trainZh } from './slices/train';
import { watchZh } from './slices/watch';

export const zh = {
  ...shellZh,
  ...chartZh,
  ...watchZh,
  ...reviewZh,
  ...trainZh,
} as const;

export type TranslationKey = keyof typeof zh;
