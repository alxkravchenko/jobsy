'use client';

import Image from 'next/image';
import { Button } from './ui/button';
import { useState } from 'react';

export default function HeroTabs() {
  const [activeTab, setActiveTab] = useState<'organize' | 'hired' | 'manage-boards'>('organize');
  
  return (
        <section className='border-t py-16'>
          <div className='container mx-auto px-4'>
            <div className='max-w-6xl mx-auto'>
              <div className='flex gap-2 justify-center mb-8'>
                <Button variant={activeTab === 'organize' ? 'default' : 'outline'} size='lg' onClick={() => setActiveTab('organize')}>
                  Organize Applications
                </Button>
                <Button variant={activeTab === 'hired' ? 'default' : 'outline'} size='lg' onClick={() => setActiveTab('hired')}>
                  Get Hired
                </Button>
                <Button variant={activeTab === 'manage-boards' ? 'default' : 'outline'} size='lg' onClick={() => setActiveTab('manage-boards')}>
                  Manage boards
                </Button>
              </div>
              <div className='relative overflow-hidden max-w-5xl mx-auto rounded-md border border-gray-200 shadow-xl'>
                {activeTab === 'organize' && <Image src='/hero-images/hero1.jpg' alt='Organize Applications' width={1200} height={800} />}
                {activeTab === 'hired' && <Image src='/hero-images/hero2.jpg' alt='Get Hired' width={1200} height={800} />}
                {activeTab === 'manage-boards' && <Image src='/hero-images/hero3.jpg' alt='Manage boards' width={1200} height={800} />}
              </div>
            </div>
          </div>
        </section>
  )
}