import { Button } from "@/components/ui/Button";
import { LogoIcon } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="container-bloom flex min-h-[60vh] flex-col items-center justify-center gap-6 py-20 text-center">
      <LogoIcon className="h-16 w-16 opacity-80" />
      <h1 className="text-5xl font-bold tracking-tight text-ink-primary">404</h1>
      <p className="max-w-sm text-ink-secondary">
        This page took a different path. Let&apos;s get you back on track.
      </p>
      <Button href="/" variant="primary" withArrow>
        Back to home
      </Button>
    </section>
  );
}
