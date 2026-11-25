'use client';

import { Board, Column, JobApplication } from '@/lib/models/models.types';
import { Award, Calendar, CheckCircle, Mic, MoreVertical, Trash2, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { cn } from 'cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { buttonVariants } from './ui/button';
import CreateJobApplicationDialog from './CreateJobApplicationDialog';
import JobApplicationCard from './JobApplicationCard';

interface KanbanBoardProps {
  board: Board;
  userId: string;
}

interface ColConfig {
  color: string;
  icon: React.ReactNode;
}

const COLUMN_CONFIG: Array<ColConfig> = [
  {
    color: 'bg-cyan-500',
    icon: <Calendar className='h-4 w-4' />,
  },
  {
    color: 'bg-purple-500',
    icon: <CheckCircle className='h-4 w-4' />,
  },
  {
    color: 'bg-yellow-500',
    icon: <Mic className='h-4 w-4' />,
  },
  {
    color: 'bg-green-500',
    icon: <Award className='h-4 w-4' />,
  },
  {
    color: 'bg-red-500',
    icon: <XCircle className='h-4 w-4' />,
  },
];

function DropableColumn({
  column,
  config,
  boardId,
  sortedColumns,
}: {
  column: Column;
  config: ColConfig;
  boardId: string;
  sortedColumns: Column[];
}) {
  const sortedJobs = column.jobApplications?.sort((a, b) => a.order - b.order) || [];
  return (
    <Card className='min-w-[300px] flex-shrink-0 shadow-md p-0'>
      <CardHeader className={cn(config.color, 'text-white rounded-t-lg pb-3 pt-3')}>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            {config.icon}
            <CardTitle className='text-white text-base font-semibold'>{column.name}</CardTitle>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'icon' }),
                'p-0 h-6 w-6 text-white hover:bg-white/20',
              )}
            >
              <MoreVertical className='h-4 w-4' />
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuGroup>
                <DropdownMenuItem className='text-destructive cursor-pointer'>
                  <Trash2 className='mr-2 h-4 w-4' /> Delete column
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className='space-y-2 pt-4 bg-gray-50/50 min-h-[400px] rounded-b-lg'>
        {sortedJobs.map((item, i) => (
          <SortableJobCard
            key={i}
            job={{ ...item, columnId: item.columnId || column._id }}
            columns={sortedColumns}
          />
        ))}
        <CreateJobApplicationDialog
          columnId={column._id}
          boardId={boardId}
        ></CreateJobApplicationDialog>
      </CardContent>
    </Card>
  );
}

function SortableJobCard({ job, columns }: { job: JobApplication; columns: Column[] }) {
  return (
    <div>
      <JobApplicationCard job={job} columns={columns} />
    </div>
  );
}

export default function KanbanBoard({ board, userId }: KanbanBoardProps) {
  const columns = board.columns;
  const sortedColumns = columns?.sort((a, b) => a.order - b.order) || [];
  return (
    <>
      <div>
        <div>
          {columns.map((col, key) => {
            const config = COLUMN_CONFIG[key] || {
              color: 'bg-gray-500',
              icon: <Calendar className='w-4 h-4' />,
            };

            return (
              <DropableColumn
                key={key}
                column={col}
                config={config}
                boardId={board._id}
                sortedColumns={sortedColumns}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
