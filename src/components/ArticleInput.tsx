import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Link as LinkIcon } from 'lucide-react';

interface ArticleInputProps {
  onProcess: (url: string) => void;
  isLoading: boolean;
}

export const ArticleInput: React.FC<ArticleInputProps> = ({ onProcess, isLoading }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onProcess(url.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-12">
      <div className="flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-xl shadow-lg border border-slate-200">
        <div className="relative flex-1">
          <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input
            type="url"
            placeholder="Paste article URL here..."
            className="pl-10 h-12 border-none focus-visible:ring-0 text-lg"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <Button 
          type="submit" 
          disabled={isLoading || !url.trim()}
          className="h-12 px-8 font-headline text-lg bg-primary hover:bg-indigo-700 transition-all rounded-lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Processing...
            </>
          ) : (
            'Load Article'
          )}
        </Button>
      </div>
      <p className="mt-3 text-center text-sm text-slate-500 font-body">
        Enter any link to start listening. Best for news, blogs, and documentation.
      </p>
    </form>
  );
};
