
"use client";

import { useState } from 'react';
import { Loader2, Sparkles, Send, Bot } from 'lucide-react';
import { getAITrainerAdvice } from '@/ai/flows/ai-trainer-advice-flow';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { useI18n } from '@/lib/i18n';
import { useTypewriter } from '@/hooks/use-typewriter';
import { useSound } from '@/hooks/use-sound';
import { motion } from 'framer-motion';
import { useSettings } from '@/contexts/settings-context';


export function AITrainer() {
  const [question, setQuestion] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useI18n();
  const { animationsEnabled } = useSettings();

  const animatedAdvice = useTypewriter(advice, 20);
  const playNotificationSound = useSound('/notification.mp3');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setAdvice('');

    try {
      const result = await getAITrainerAdvice({ question });
      if (result.advice) {
        setAdvice(result.advice);
        playNotificationSound();
      } else {
        throw new Error('No advice received from the AI.');
      }
    } catch (error) {
      console.error('AI Trainer Error:', error);
      toast({
        variant: 'destructive',
        title: t('aiTrainer.errorTitle'),
        description: t('aiTrainer.errorDescription'),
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
      <div className="text-center space-y-4">
        <Bot className="mx-auto h-12 w-12 text-primary" />
        <h2 className="text-3xl font-bold tracking-tight">{t('aiTrainer.title')}</h2>
        <p className="mt-2 text-muted-foreground">
          {t('aiTrainer.description')}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
         <div className="flex flex-wrap gap-2 justify-center">
            <Button variant="outline" size="sm" onClick={() => handleSampleQuestion(t('aiTrainer.sampleQuestion1'))} disabled={loading}>{t('aiTrainer.sampleQuestion1')}</Button>
            <Button variant="outline" size="sm" onClick={() => handleSampleQuestion(t('aiTrainer.sampleQuestion2'))} disabled={loading}>{t('aiTrainer.sampleQuestion2')}</Button>
            <Button variant="outline" size="sm" onClick={() => handleSampleQuestion(t('aiTrainer.sampleQuestion3'))} disabled={loading}>{t('aiTrainer.sampleQuestion3')}</Button>
        </div>

        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="question" className="sr-only">{t('aiTrainer.inputLabel')}</Label>
            <div className="relative">
              <Textarea
                id="question"
                placeholder={t('aiTrainer.inputPlaceholder')}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                disabled={loading}
                rows={4}
                className="text-base pr-14"
              />
              <Button
                type="submit"
                disabled={loading || !question.trim()}
                className="absolute bottom-2.5 right-2.5 rtl:left-2.5 rtl:right-auto"
                size="icon"
              >
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
                <span className="sr-only">Send</span>
              </Button>
            </div>
        </div>
      </form>

      {loading && (
        <Card>
          <CardContent className="p-8 flex items-center justify-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            <p className="text-muted-foreground">{t('aiTrainer.typing')}</p>
          </CardContent>
        </Card>
      )}

      {advice && (
        <motion.div initial={animationsEnabled ? { opacity: 0, y: 10 } : false} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardContent className="p-6">
            <p className="text-base text-foreground whitespace-pre-wrap leading-relaxed">
              {animatedAdvice}
            </p>
          </CardContent>
        </Card>
        </motion.div>
      )}
    </div>
  );
}
