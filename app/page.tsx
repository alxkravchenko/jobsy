'use client';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'organize' | 'hired' | 'manage-boards'>('organize');
  return (
    <div className='flex min-h-screen flex-col bg-white'>
      <main className='flex-1'>
        <section className='container mx-auto px-4 py-32'>
          <div className='text-center display-flex flex-col items-center justify-center'>
            <h1 className='text-4xl font-bold text-gray-950'>
              Welcome to Jobsy - new way for jobs applications
            </h1>
            <p className='text-lg text-gray-600'>Manage your job applications in one place.</p>
            <Link href='/sign-up'>
              <Button variant='default' size='lg'>
                Get Started
                <ArrowRight className='h-4 w-4' />
              </Button>
            </Link>
            <p className='text-sm text-gray-500 mt-4'>No credit card required.</p>
          </div>
        </section>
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
      </main>
    </div>
  );
}
