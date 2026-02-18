import { useState } from 'react';
import { MessageSquare, Send, Paperclip } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const threads = [
  { id: '1', title: 'Re: Kitchen finish options', context: 'Decision · River House', unread: 2, lastMessage: '2h ago' },
  { id: '2', title: 'Re: Exterior material palette', context: 'Decision · River House', unread: 0, lastMessage: '1d ago' },
  { id: '3', title: 'Drawing A-101 questions', context: 'File · Park Tower', unread: 1, lastMessage: '5h ago' },
];

const messages = [
  { id: '1', author: 'Sarah Chen', body: 'Can we add Option C with the matte finish?', time: '10:30 AM', isOwn: false },
  { id: '2', author: 'You', body: 'Yes, I’ll add it and republish by EOD.', time: '10:45 AM', isOwn: true },
];

export function MessagesPage() {
  const [selectedId, setSelectedId] = useState<string | null>(threads[0]?.id ?? null);

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4 animate-fade-in">
      {/* Thread list */}
      <Card className="flex w-80 shrink-0 flex-col border-border overflow-hidden">
        <CardHeader className="border-b border-border">
          <CardTitle>Threads</CardTitle>
          <p className="text-sm text-muted-foreground">Contextual conversations</p>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-0">
          <ul>
            {threads.map((thread) => (
              <li key={thread.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(thread.id)}
                  className={cn(
                    'w-full border-b border-border px-4 py-3 text-left transition-colors hover:bg-muted/50',
                    selectedId === thread.id && 'bg-primary/10'
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-medium truncate">{thread.title}</span>
                    {thread.unread > 0 && (
                      <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                        {thread.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{thread.context}</p>
                  <p className="text-xs text-muted-foreground mt-1">{thread.lastMessage}</p>
                </button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Thread view */}
      <Card className="flex flex-1 flex-col border-border overflow-hidden min-w-0">
        {selectedId ? (
          <>
            <CardHeader className="border-b border-border">
              <CardTitle className="truncate">{threads.find((t) => t.id === selectedId)?.title}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {threads.find((t) => t.id === selectedId)?.context}
              </p>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto flex flex-col gap-4 p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'max-w-[85%] rounded-lg px-4 py-2',
                    msg.isOwn ? 'ml-auto bg-primary text-primary-foreground' : 'mr-auto bg-muted'
                  )}
                >
                  <p className="text-xs font-medium opacity-90">{msg.author}</p>
                  <p className="text-sm mt-1">{msg.body}</p>
                  <p className="text-xs opacity-75 mt-1">{msg.time}</p>
                </div>
              ))}
            </CardContent>
            <div className="flex gap-2 border-t border-border p-4">
              <Button variant="ghost" size="icon" aria-label="Attach file">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Input placeholder="Write a message..." className="flex-1" />
              <Button variant="primary" size="icon" aria-label="Send">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </>
        ) : (
          <CardContent className="flex flex-1 flex-col items-center justify-center text-center">
            <MessageSquare className="h-12 w-12 text-muted-foreground" />
            <p className="mt-4 font-medium">Select a thread</p>
            <p className="text-sm text-muted-foreground">Conversations are tied to decisions, files, and tasks.</p>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
