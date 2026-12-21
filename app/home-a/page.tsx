import type { Metadata } from 'next';
import { PageChrome } from '@/components/PageChrome';
import { HomeA } from '@/components/home/HomeA';

export const metadata: Metadata = {
  title: 'Homepage option A · The Bench · DISCOVER Supply Chain',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageChrome page="home"><HomeA /></PageChrome>;
}
