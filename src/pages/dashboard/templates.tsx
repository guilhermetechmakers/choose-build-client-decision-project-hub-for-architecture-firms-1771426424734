import { Link } from 'react-router-dom';
import { LayoutTemplate, Plus, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const templates = [
  { id: '1', name: 'Residential - Single family', phases: 7, decisions: 12, version: 'v2' },
  { id: '2', name: 'Commercial - Tenant fit-out', phases: 5, decisions: 8, version: 'v1' },
];

export function TemplatesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Templates library</h1>
          <p className="text-muted-foreground">Reusable project and decision templates to standardize delivery.</p>
        </div>
        <Button variant="primary" className="gap-2">
          <Plus className="h-4 w-4" />
          New template
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => (
          <Card key={t.id} className="border-border transition-shadow hover:shadow-card-hover">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <LayoutTemplate className="h-5 w-5 text-primary" />
                </div>
                <Badge variant="secondary">{t.version}</Badge>
              </div>
              <h3 className="mt-4 font-semibold">{t.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {t.phases} phases · {t.decisions} decision sets
              </p>
              <Button variant="ghost" size="sm" className="mt-4 w-full justify-between" asChild>
                <Link to={`/dashboard/templates/${t.id}`}>
                  Apply or edit
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <LayoutTemplate className="h-12 w-12 text-muted-foreground" />
          <p className="mt-4 font-medium">Create a template</p>
          <p className="text-sm text-muted-foreground">Save a project as a template for future use.</p>
          <Button variant="outline" className="mt-4">
            Create from project
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
