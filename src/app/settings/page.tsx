import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { commit, env } from "@/lib/config";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-4 sm:p-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>
            <h1>Settings</h1>
          </CardTitle>
          <CardDescription>Details of this deployment.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-4">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-muted-foreground">Environment</dt>
              <dd>
                <Badge>{env}</Badge>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-sm text-muted-foreground">Commit</dt>
              <dd>
                <code className="font-mono text-sm">{commit}</code>
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}
