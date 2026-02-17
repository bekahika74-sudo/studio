
"use client";

import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { getAITrainerAdvice } from '@/ai/flows/ai-trainer-advice-flow';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from './ui/label';

export function AITrainer() {
  const [question, setQuestion] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setAdvice('');

    try {
      const result = await getAITrainerAdvice({ question });
      if (result.advice) {
        setAdvice(result.advice);
      } else {
        throw new Error('No advice received from the AI.');
      }
    } catch (error) {
      console.error('AI Trainer Error:', error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description:
          "Couldn't get advice from the AI trainer. Please check your API key and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Trainer
        </CardTitle>
        <CardDescription>
          Ask about exercises, muscles, or workout plans.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="question">Your Question</Label>
            <Textarea
              id="question"
              placeholder="e.g., How can I improve my squat form?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={loading}
              rows={3}
            />
          </div>
          {loading && (
            <div className="flex items-center justify-center rounded-md border border-dashed p-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {advice && (
            <div className="rounded-md border bg-secondary/50 p-4">
              <p className="text-sm text-secondary-foreground whitespace-pre-wrap">
                {advice}
              </p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            disabled={loading || !question.trim()}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            {loading ? 'Getting Advice...' : 'Ask Your Trainer'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
