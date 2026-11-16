import HeroTabs from '@/components/HeroTabs';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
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
        <HeroTabs />
      </main>
    </div>
  );
}
