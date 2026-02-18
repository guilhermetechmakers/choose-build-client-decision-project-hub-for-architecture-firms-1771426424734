import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, GanttChart, List, Filter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { ProjectPhase } from '@/types';

const phases: { id: ProjectPhase; label: string }[] = [
  { id: 'kickoff', label: 'Kickoff' },
  { id: 'concept', label: 'Concept' },
  { id: 'schematic', label: 'Schematic' },
  { id: 'dd', label: 'DD' },
  { id: 'permitting', label: 'Permitting' },
  { id: 'ca', label: 'CA' },
  { id: 'handover', label: 'Handover' },
];

const projects = [
  { id: '1', name: 'River House', clientName: 'Acme Corp', phase: 'schematic' as ProjectPhase, progress: 65, decisionCount: 3 },
  { id: '2', name: 'Park Tower', clientName: 'Park LLC', phase: 'dd' as ProjectPhase, progress: 40, decisionCount: 7 },
  { id: '3', name: 'West Loft', clientName: 'West Family', phase: 'concept' as ProjectPhase, progress: 20, decisionCount: 1 },
];

export function ProjectBoardPage() {
  const [view, setView] = useState<'timeline' | 'list'>('timeline');
  const [selectedPhase, setSelectedPhase] = useState<ProjectPhase | null>(null);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Project board</h1>
          <p className="text-muted-foreground">Timeline and phase management.</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={view === 'timeline' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setView('timeline')}
            aria-pressed={view === 'timeline'}
          >
            <GanttChart className="h-4 w-4 mr-1" />
            Timeline
          </Button>
          <Button
            variant={view === 'list' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setView('list')}
            aria-pressed={view === 'list'}
          >
            <List className="h-4 w-4 mr-1" />
            List
          </Button>
        </div>
      </div>

      {/* Phase timeline */}
      <Card className="border-border overflow-hidden">
        <CardContent className="p-0">
          <div className="flex overflow-x-auto">
            {phases.map((phase) => (
              <button
                key={phase.id}
                type="button"
                onClick={() => setSelectedPhase(selectedPhase === phase.id ? null : phase.id)}
                className={cn(
                  'flex shrink-0 flex-col items-center border-r border-border px-6 py-4 min-w-[100px] transition-colors hover:bg-muted/50',
                  selectedPhase === phase.id && 'bg-primary/10'
                )}
              >
                <span className="text-sm font-medium">{phase.label}</span>
                <span className="mt-1 text-xs text-muted-foreground">
                  {projects.filter((p) => p.phase === phase.id).length} projects
                </span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {selectedPhase && (
          <Badge variant="secondary">
            {phases.find((p) => p.id === selectedPhase)?.label}
            <button
              type="button"
              className="ml-1 rounded-full hover:bg-muted"
              onClick={() => setSelectedPhase(null)}
              aria-label="Clear filter"
            >
              ×
            </button>
          </Badge>
        )}
      </div>

      {/* Project cards / list */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects
          .filter((p) => !selectedPhase || p.phase === selectedPhase)
          .map((project) => (
            <Card key={project.id} className="border-border transition-shadow hover:shadow-card-hover">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{project.name}</h3>
                    <p className="text-sm text-muted-foreground">{project.clientName}</p>
                  </div>
                  <Badge variant="secondary">
                    {phases.find((p) => p.id === project.phase)?.label}
                  </Badge>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Phase progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {project.decisionCount} decision checkpoint(s)
                </p>
                <Button variant="ghost" size="sm" className="mt-4 w-full justify-between" asChild>
                  <Link to={`/dashboard/projects/${project.id}`}>
                    View timeline
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );
}
