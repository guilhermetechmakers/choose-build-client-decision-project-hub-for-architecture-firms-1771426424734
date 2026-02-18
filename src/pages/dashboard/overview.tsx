import { Link } from 'react-router-dom';
import {
  FolderKanban,
  ClipboardList,
  Calendar,
  TrendingUp,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const pendingApprovals = [
  { id: '1', title: 'Kitchen finish options', projectName: 'River House', publishedAt: '2 days ago' },
  { id: '2', title: 'Exterior material palette', projectName: 'River House', publishedAt: '1 day ago' },
];

const activity = [
  { id: '1', text: 'Decision "Kitchen finish options" published', time: '2h ago' },
  { id: '2', text: 'Sarah approved "Bathroom fixtures"', time: '5h ago' },
  { id: '3', text: 'New file uploaded to River House', time: '1d ago' },
];

const chartData = [
  { name: 'Mon', approvals: 4 },
  { name: 'Tue', approvals: 3 },
  { name: 'Wed', approvals: 7 },
  { name: 'Thu', approvals: 2 },
  { name: 'Fri', approvals: 5 },
  { name: 'Sat', approvals: 1 },
  { name: 'Sun', approvals: 0 },
];

export function DashboardOverviewPage() {
  const isLoading = false;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Overview</h1>
        <p className="text-muted-foreground">Your projects and pending approvals at a glance.</p>
      </div>

      {/* KPI tiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending approvals
            </CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <span className="text-2xl font-bold">5</span>
                <p className="text-xs text-muted-foreground">Across 3 projects</p>
              </>
            )}
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active projects
            </CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <span className="text-2xl font-bold">12</span>
                <p className="text-xs text-success">+2 this month</p>
              </>
            )}
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg. approval time
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <>
                <span className="text-2xl font-bold">2.3d</span>
                <p className="text-xs text-success">↓ 18% vs last month</p>
              </>
            )}
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Decisions this week
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <span className="text-2xl font-bold">22</span>
                <p className="text-xs text-muted-foreground">Approved</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Pending approvals widget */}
        <Card className="border-border lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Pending approvals</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/decisions">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : (
              <ul className="space-y-3">
                {pendingApprovals.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/dashboard/decisions?highlight=${item.id}`}
                      className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                    >
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.projectName}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="warning">Pending</Badge>
                        <span className="text-xs text-muted-foreground">{item.publishedAt}</span>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Activity feed */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (
              <ul className="space-y-4">
                {activity.map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <div className="h-2 w-2 shrink-0 rounded-full bg-primary mt-1.5" />
                    <div>
                      <p className="text-sm">{item.text}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Approvals this week</CardTitle>
          <p className="text-sm text-muted-foreground">Number of decisions approved per day</p>
        </CardHeader>
        <CardContent>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgb(var(--card))',
                    border: '1px solid rgb(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="approvals"
                  stroke="rgb(var(--primary))"
                  fill="rgb(var(--primary) / 0.2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-4">
        <Button variant="primary" asChild>
          <Link to="/dashboard/decisions/new">Create decision</Link>
        </Button>
        <Button variant="secondary" asChild>
          <Link to="/dashboard/projects">View project board</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/dashboard/meetings">
            <Calendar className="mr-2 h-4 w-4" />
            Upcoming meetings
          </Link>
        </Button>
      </div>
    </div>
  );
}
