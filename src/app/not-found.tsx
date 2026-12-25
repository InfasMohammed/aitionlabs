import { LogoMark } from "@/components/brand/LogoMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Container className="flex min-h-[80vh] flex-col items-center justify-center pt-28 pb-20 text-center">
      <LogoMark variant="dark" className="h-20 w-auto opacity-80" />
      <p className="mt-8 font-mono text-sm font-bold tracking-[0.3em] text-brand-soft">ERROR 404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">This connection doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-md text-slate-soft">The page you&apos;re looking for was moved, renamed or never wired up.</p>
      <ButtonLink href="/" className="mt-10">
        Back to home
      </ButtonLink>
    </Container>
  );
}
