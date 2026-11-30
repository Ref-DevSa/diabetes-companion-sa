import { useTranslation } from 'react-i18next';
import { isDemoContent } from '../lib/demoMode';
import { NoticeCard } from './NoticeCard';

/** Shown on S5, S6 and S7 only while the demo content switch is on (question 42). */
export function DemoContentNotice() {
  const { t } = useTranslation();
  return isDemoContent() ? <NoticeCard>{t('notice.demoContent')}</NoticeCard> : null;
}
