import type { Metadata } from 'next';
import { PageChrome } from '@/components/PageChrome';
import { HomeB } from '@/components/home/HomeB';

export const metadata: Metadata = {
  title: 'Homepage option B · The Room · DISCOVER Supply Chain',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PageChrome page="home"><HomeB /></PageChrome>;
}
