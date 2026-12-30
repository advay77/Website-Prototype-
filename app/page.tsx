import type { Metadata } from 'next';
import { PageChrome } from '@/components/PageChrome';
import { Home } from '@/components/home/Home';

export const metadata: Metadata = {
  title: 'DISCOVER Supply Chain · The network that builds supply chain leaders',
  description: 'DISCOVER is a not-for-profit, cross-industry network where supply chain professionals grow and companies build their leadership pipeline. Annual Summit, executive Career Chats and a year-round community since 2017.',
};

export default function HomePage() {
  return <PageChrome page="home"><Home /></PageChrome>;
}
