import { useState } from 'react';
import { FolderOpen, FileText, Image, Upload, Link2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const folders = [
  { id: '1', name: 'Drawings', count: 12 },
  { id: '2', name: 'Specs', count: 5 },
  { id: '3', name: 'Photos', count: 28 },
];

const files = [
  { id: '1', name: 'A-101 Floor Plan.pdf', type: 'pdf', size: '2.4 MB', linkedTo: 'Kitchen finish options' },
  { id: '2', name: 'Option A - Matte.jpg', type: 'image', size: '1.1 MB', linkedTo: null },
  { id: '3', name: 'Option B - Gloss.jpg', type: 'image', size: '980 KB', linkedTo: null },
];

export function FilesPage() {
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Files & drawings</h1>
          <p className="text-muted-foreground">Manage project assets with versions and access control.</p>
        </div>
        <Button variant="primary" className="gap-2">
          <Upload className="h-4 w-4" />
          Upload
        </Button>
      </div>

      <div className="flex gap-6">
        {/* Folder browser */}
        <Card className="w-56 shrink-0 border-border">
          <CardHeader>
            <CardTitle className="text-sm">Folders</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ul>
              {folders.map((folder) => (
                <li key={folder.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedFolderId(folder.id)}
                    className={cn(
                      'flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors hover:bg-muted/50',
                      selectedFolderId === folder.id && 'bg-primary/10 text-primary'
                    )}
                  >
                    <FolderOpen className="h-4 w-4 shrink-0" />
                    <span className="truncate">{folder.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{folder.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="flex-1 min-w-0">
          <Input
            placeholder="Search files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-4 max-w-sm"
          />
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-sm">Files</CardTitle>
            <p className="text-muted-foreground text-sm">
              Full-width viewer with metadata and version history. Link to decisions via Link-to-decision.
            </p>
          </CardHeader>
            <CardContent>
              <ul className="divide-y divide-border">
                {files.map((file) => (
                  <li key={file.id} className="flex items-center gap-4 py-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                      {file.type === 'pdf' ? (
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <Image className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.size}</p>
                      {file.linkedTo && (
                        <p className="text-xs text-primary mt-1 flex items-center gap-1">
                          <Link2 className="h-3 w-3" />
                          Linked to {file.linkedTo}
                        </p>
                      )}
                    </div>
                    <Button variant="ghost" size="sm">Preview</Button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
