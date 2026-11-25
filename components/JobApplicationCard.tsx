import { Column, JobApplication } from '@/lib/models/models.types';
import { Card, CardContent } from './ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Edit, ExternalLink, MoreVertical, Trash2 } from 'lucide-react';
import { cn } from 'cn';
import { buttonVariants } from './ui/button';

interface JobApplicationCardProps {
  job: JobApplication;
  columns: Column[];
}

export default function JobApplicationCard({ job, columns }: JobApplicationCardProps) {
  return (
    <Card className='gap-0 py-0 shadow-sm transition-shadow hover:shadow-md'>
      <CardContent className='flex items-start justify-between gap-2 p-3'>
        <div className='min-w-0 flex-1 space-y-1.5'>
          <h3 className='truncate text-sm font-semibold text-gray-900'>{job.position}</h3>
          <p className='truncate text-sm text-gray-600'>{job.company}</p>
          {job.description && <p className='line-clamp-2 text-xs text-gray-500'>{job.description}</p>}
          {job.tags && job.tags.length > 0 && (
            <ul className='flex flex-wrap gap-1.5'>
              {job.tags.map((tag) => (
                <li key={tag} className='rounded-full bg-blue-50 px-2 py-0.5 text-xs text-gray-700'>
                  {tag}
                </li>
              ))}
            </ul>
          )}
          {job.jobUrl && (
            <a
              href={job.jobUrl}
              target='_blank'
              rel='noopener noreferrer'
              onClick={(e) => e.stopPropagation()}
              className='inline-flex max-w-full items-center gap-1 text-xs text-primary hover:underline'
            >
              <span className='truncate'>{new URL(job.jobUrl).hostname}</span>
              <ExternalLink className='h-3 w-3 shrink-0' />
            </a>
          )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'shrink-0 p-0')}
          >
            <MoreVertical className='h-4 w-4' />
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            <DropdownMenuGroup>
              <DropdownMenuItem className='cursor-pointer'>
                <Edit />
                Edit
              </DropdownMenuItem>
              {columns
                .filter((col) => col._id !== job.columnId)
                .map((column) => (
                  <DropdownMenuItem key={column._id} className='cursor-pointer'>
                    Move to {column.name}
                  </DropdownMenuItem>
                ))}
              <DropdownMenuItem className='cursor-pointer text-destructive'>
                <Trash2 />
                Delete
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardContent>
    </Card>
  );
}
