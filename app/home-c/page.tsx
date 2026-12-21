import type { Metadata } from 'next';
import { PageChrome } from '@/components/PageChrome';
import { HomeC } from '@/components/home/HomeC';

export const metadata: Metadata = {
  title: 'Homepage option C · The Network · DISCOVER Supply Chain',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageChrome page="home"><HomeC /></PageChrome>;
}
