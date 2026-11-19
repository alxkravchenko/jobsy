'use client';

import Link from 'next/link';
import { Button, buttonVariants } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Avatar, AvatarFallback } from './ui/avatar';
import { cn } from '@/lib/utils';
import SignOutBtn from './SignOutBtn';
import { useSession } from '@/lib/auth/auth-client';

export default function Header() {
  const {data: session} = useSession();

  return (
    <header className='flex items-center bg-white border-b border-gray-200 py-2 h-16'>
      <div className='container px-4 mx-auto flex items-center justify-between'>
        <Link href='/' className='text-2xl font-bold text-gray-900'>
          Jobsy
        </Link>
        <nav>
          {session?.user ? (
            <>
              <Link href='/dashboard' className={buttonVariants({ variant: 'ghost' })}>
                Dashboard
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger className={cn(buttonVariants({ variant: 'ghost' }), 'p-0')}>
                  <Avatar>
                    <AvatarFallback className='bg-blue-500 text-white'>
                      {session.user?.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="font-normal">
                      <div>
                        <div>{session.user?.name}</div>
                        <div>{session.user?.email}</div>
                      </div>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuGroup>
                    <SignOutBtn />
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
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
          )}
        </nav>
      </div>
    </header>
  );
}
