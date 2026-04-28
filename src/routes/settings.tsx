import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui-bits";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <AppShell topbar={<div className="text-sm font-semibold">Settings</div>}>
      <div className="mx-auto max-w-[1400px] space-y-6 p-6">
        <h1 className="text-2xl font-bold tracking-tight">Workspace Settings</h1>
        <Card className="p-6 text-sm text-muted-foreground">
          Configuration panels for API keys, validation rules, and team members will appear here.
        </Card>
      </div>
    </AppShell>
  );
}