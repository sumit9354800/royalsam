import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-espresso pt-24">
      <div className="container-site text-center">
        <p className="eyebrow eyebrow-plain">404</p>
        <h1 className="display mt-6 text-5xl text-ivory md:text-7xl">This room hasn&rsquo;t been designed yet.</h1>
        <div className="mt-10"><Button href="/">Back to Home</Button></div>
      </div>
    </section>
  );
}
