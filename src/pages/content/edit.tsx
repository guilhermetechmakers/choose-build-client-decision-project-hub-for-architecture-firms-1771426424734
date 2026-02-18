import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, History } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function EditContentPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Back">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Manage content</h1>
          <p className="text-muted-foreground">File detail, replace file, permissions, change log.</p>
        </div>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            File detail
          </CardTitle>
          <CardContent className="pt-0 text-sm text-muted-foreground">
            ID: {id}. Replace file, update permissions, view version history.
          </CardContent>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="secondary">Replace file</Button>
          <Button variant="outline">Permissions</Button>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Change log
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Version history and audit trail.</p>
        </CardContent>
      </Card>
    </div>
  );
}
