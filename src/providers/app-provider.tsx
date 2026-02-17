
"use client";

import { I18nProvider } from "@/lib/i18n";
import { SettingsProvider } from "@/contexts/settings-context";

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <I18nProvider>
            <SettingsProvider>
                {children}
            </SettingsProvider>
        </I18nProvider>
    )
}
