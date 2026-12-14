import { CircleButton } from "@/components/site/buttons";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-8 px-5 text-center">
      <p className="t-giant text-primary">404</p>
      <p className="t-lead">This page doesn’t exist.</p>
      <CircleButton href="/">Back home</CircleButton>
    </section>
  );
}
