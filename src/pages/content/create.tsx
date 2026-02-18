import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, Link2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  linkToDecision: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function CreateContentPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 500));
    toast.success('Content uploaded.');
    navigate('/dashboard/files');
  };

  return (
    <div className="mx-auto max-w-xl space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Upload content</h1>
        <p className="text-muted-foreground">Drag-and-drop uploads with metadata and linking.</p>
      </div>

      <Card className="border-border">
        <CardContent className="pt-6">
          <div className="rounded-lg border-2 border-dashed border-border p-12 text-center">
            <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-2 text-sm font-medium">Drop files here or click to upload</p>
            <p className="text-xs text-muted-foreground">PDF, images up to 50MB</p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Metadata</CardTitle>
          <CardDescription>Name and optional link to a decision.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">File name / label</Label>
              <Input id="name" {...register('name')} className={cn(errors.name && 'border-destructive')} />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkToDecision" className="flex items-center gap-1">
                <Link2 className="h-4 w-4" />
                Link to decision (optional)
              </Label>
              <Input id="linkToDecision" placeholder="Decision ID or search..." {...register('linkToDecision')} />
            </div>
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              Upload
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
