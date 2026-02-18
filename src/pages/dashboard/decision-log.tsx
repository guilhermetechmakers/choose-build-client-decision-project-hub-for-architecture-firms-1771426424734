import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, LayoutGrid, List, ChevronRight, FileText, DollarSign } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { DecisionStatus } from '@/types';

const statusOptions: { value: DecisionStatus | ''; label: string }[] = [
  { value: '', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'changes_requested', label: 'Changes requested' },
  { value: 'draft', label: 'Draft' },
];

const decisions = [
  {
    id: '1',
    title: 'Kitchen finish options',
    description: 'Cabinet and countertop material selection',
    status: 'pending' as DecisionStatus,
    costDelta: 2400,
    lastActivity: '2 days ago',
    projectName: 'River House',
    thumbnail: null,
  },
  {
    id: '2',
    title: 'Exterior material palette',
    description: 'Siding and trim color and material',
    status: 'approved' as DecisionStatus,
    costDelta: 0,
    lastActivity: '1 week ago',
    projectName: 'River House',
    thumbnail: null,
  },
  {
    id: '3',
    title: 'Bathroom fixtures',
    description: 'Faucet and hardware selection',
    status: 'changes_requested' as DecisionStatus,
    costDelta: 1200,
    lastActivity: '3 days ago',
    projectName: 'Park Tower',
    thumbnail: null,
  },
];

const statusVariant: Record<DecisionStatus, 'default' | 'success' | 'warning' | 'secondary'> = {
  draft: 'secondary',
  pending: 'warning',
  approved: 'success',
  changes_requested: 'secondary',
};

export function DecisionLogPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<DecisionStatus | ''>('');
  const [layout, setLayout] = useState<'grid' | 'list'>('list');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = decisions.filter(
    (d) =>
      (d.title.toLowerCase().includes(search.toLowerCase()) ||
        d.projectName.toLowerCase().includes(search.toLowerCase())) &&
      (statusFilter === '' || d.status === statusFilter)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Decision log</h1>
          <p className="text-muted-foreground">Centralized list and detail view of decision cards.</p>
        </div>
        <Button variant="primary" asChild>
          <Link to="/dashboard/decisions/new">Create decision</Link>
        </Button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search decisions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as DecisionStatus | '')}
            className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
            aria-label="Filter by status"
          >
            {statusOptions.map((opt) => (
              <option key={opt.value || 'all'} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setLayout('grid')}
            aria-pressed={layout === 'grid'}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setLayout('list')}
            aria-pressed={layout === 'list'}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className={cn('grid gap-4', layout === 'grid' && 'md:grid-cols-2 lg:grid-cols-3')}>
        {filtered.map((decision) => (
          <Card
            key={decision.id}
            className={cn(
              'border-border cursor-pointer transition-all hover:shadow-card-hover',
              selectedId === decision.id && 'ring-2 ring-primary'
            )}
            onClick={() => setSelectedId(selectedId === decision.id ? null : decision.id)}
          >
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <FileText className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold">{decision.title}</h3>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-1">{decision.description}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge variant={statusVariant[decision.status]}>{decision.status}</Badge>
                    {decision.costDelta != null && decision.costDelta > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <DollarSign className="h-3 w-3" />
                        +{decision.costDelta.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {decision.projectName} · {decision.lastActivity}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="border-border">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <FileText className="h-12 w-12 text-muted-foreground" />
            <p className="mt-4 font-medium">No decisions match your filters</p>
            <p className="text-sm text-muted-foreground">Try adjusting search or status.</p>
            <Button variant="primary" className="mt-4" asChild>
              <Link to="/dashboard/decisions/new">Create decision</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
