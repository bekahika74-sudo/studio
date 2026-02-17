
'use client';

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from './ui/button';
import { SettingsIcon } from 'lucide-react';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useI18n, localeDetails, type Locale } from '@/lib/i18n';
import { SettingsToggles } from '@/components/settings-toggles';
import { Separator } from './ui/separator';

export function Settings() {
    const { locale, setLocale, t } = useI18n();
    
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <SettingsIcon />
                    <span className="sr-only">{t('settings.title')}</span>
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>{t('settings.title')}</SheetTitle>
                </SheetHeader>
                <div className="py-4 space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="language-select">{t('settings.language')}</Label>
                         <Select value={locale} onValueChange={(value) => setLocale(value as Locale)}>
                            <SelectTrigger id="language-select">
                                <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                                {localeDetails.map(detail => (
                                    <SelectItem key={detail.id} value={detail.id}>{detail.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <Separator />
                    <div className="space-y-4">
                       <SettingsToggles />
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}
