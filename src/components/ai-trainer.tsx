
"use client";

import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { getAITrainerAdvice } from '@/ai/flows/ai-trainer-advice-flow';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';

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

  const handleSampleQuestion = (sample: string) => {
    setQuestion(sample);
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight">Ask Your Trainer</h2>
        <p className="mt-2 text-muted-foreground">
          Get beginner-friendly fitness advice powered by AI.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="question">Your Question</Label>
          <Textarea
            id="question"
            placeholder="e.g., How can I improve my squat form?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={loading}
            rows={4}
            className="text-base"
          />
        </div>
         <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => handleSampleQuestion('What are good beginner exercises for back?')} disabled={loading}>Beginner back exercises</Button>
            <Button variant="outline" size="sm" onClick={() => handleSampleQuestion('How do I warm up properly before a workout?')} disabled={loading}>Proper warm-up</Button>
            <Button variant="outline" size="sm" onClick={() => handleSampleQuestion('Should I do cardio before or after weights?')} disabled={loading}>Cardio or weights first?</Button>
        </div>
        <Button
          type="submit"
          disabled={loading || !question.trim()}
          className="w-full"
          size="lg"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Getting Advice...
            </>
          ) : (
             <>
              <Sparkles className="mr-2 h-5 w-5" />
              Ask Your Trainer
             </>
          )}
        </Button>
      </form>

      {loading && (
        <Card>
          <CardContent className="p-8 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </CardContent>
        </Card>
      )}

      {advice && (
        <Card>
          <CardContent className="p-6">
            <p className="text-base text-foreground whitespace-pre-wrap leading-relaxed">
              {advice}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
