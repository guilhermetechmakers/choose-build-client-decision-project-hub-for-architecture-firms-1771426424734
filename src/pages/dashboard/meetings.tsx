import { Calendar, Plus, FileText, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const upcoming = [
  { id: '1', title: 'River House - Design review', date: 'Tomorrow, 10:00 AM', attendees: 4 },
  { id: '2', title: 'Park Tower - Client check-in', date: 'Fri, 2:00 PM', attendees: 3 },
];

export function MeetingsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Meetings & agendas</h1>
          <p className="text-muted-foreground">Schedule meetings and capture agendas, minutes, and action items.</p>
        </div>
        <Button variant="primary" className="gap-2">
          <Plus className="h-4 w-4" />
          New meeting
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming meetings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {upcoming.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div>
                    <p className="font-medium">{m.title}</p>
                    <p className="text-sm text-muted-foreground">{m.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{m.attendees}</span>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Agenda builder
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Link agenda items to decisions, drawings, and tasks. Export minutes as PDF.
            </p>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">
              Create agenda template
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
