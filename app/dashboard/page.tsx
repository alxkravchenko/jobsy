import KanbanBoard from '@/components/KanbanBoard';
import { getSession } from '@/lib/auth/auth';
import connectDB from '@/lib/db';
import { Board } from '@/lib/models';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className='container mx-auto px-4 py-6'>
          <div className='flex min-h-screen flex-col bg-white'>Loading...</div>
        </div>
      }
    >
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  const session = await getSession();

  if (!session?.user) {
    redirect('/sign-in');
  }

  await connectDB();
  const board = await Board.findOne({
    userId: session.user.id,
    name: 'Job tracker',
  }).populate({
    path: 'columns',
    populate: {
      path: 'jobApplications',
    },
  });

  return (
    <div className='min-h-screen bg-white'>
      <div className='container mx-auto px-4 py-6'>
        <div className='mb-6'>
          <h1 className='text-3xl text-black font-bold'>{board.name}</h1>
          <p className='text-gray-600'>Track your job applications</p>
        </div>
        <KanbanBoard board={JSON.parse(JSON.stringify(board))} userId={session.user.id} />
      </div>
    </div>
  );
}
