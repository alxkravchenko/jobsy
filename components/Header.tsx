import Link from 'next/link';
import { buttonVariants } from './ui/button';

export default function Header() {
  return (
    <header className='flex items-center bg-white border-b border-gray-200 py-2 h-16'>
      <div className='container px-4 mx-auto flex items-center justify-between'>
        <Link href='/' className='text-2xl font-bold text-gray-900'>
          Jobsy
        </Link>
        <nav>
          <ul className='flex space-x-2'>
            <li>
              <Link href='/sign-up' className={buttonVariants({ variant: 'default' })}>
                Get started
              </Link>
            </li>
            <li>
              <Link href='/sign-in' className={buttonVariants({ variant: 'secondary' })}>
                Login
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
