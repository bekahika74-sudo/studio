
'use client';

import { useSettings } from "@/contexts/settings-context";
import { useI18n } from "@/lib/i18n";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";

export function SettingsToggles() {
    const { soundEnabled, setSoundEnabled, animationsEnabled, setAnimationsEnabled } = useSettings();
    const { t } = useI18n();

    return (
        <>
            <div className="flex items-center justify-between">
                <Label htmlFor="sound-toggle">{t('settings.enableSounds')}</Label>
                <Switch
                    id="sound-toggle"
                    checked={soundEnabled}
                    onCheckedChange={setSoundEnabled}
                />
            </div>
            <div className="flex items-center justify-between">
                <Label htmlFor="animation-toggle">{t('settings.enableAnimations')}</Label>
                <Switch
                    id="animation-toggle"
                    checked={animationsEnabled}
                    onCheckedChange={setAnimationsEnabled}
                />
            </div>
        </>
    );
}
