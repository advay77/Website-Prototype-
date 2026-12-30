import type { Metadata } from 'next';
import { PageChrome } from '@/components/PageChrome';
import { About } from '@/components/about/About';
import './about.css';
import './phone.css';

export const metadata: Metadata = {
  title: 'About DISCOVER · Building bridges, breaking down barriers',
  description: 'DISCOVER is a cross-industry, not-for-profit organization that drives the development of leaders in supply chain. Our vision, mission, Board of Directors, Member Partners and Advisory Council.',
};

export default function AboutPage() {
  return (
    <PageChrome page="about">
      <About />
    </PageChrome>
  );
}
