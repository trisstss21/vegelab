import { Button } from "@/components/Button";
export default function NotFound() {
  return (
    <section className="wrap py-32 text-center">
      <p className="label text-leaf-dark">404</p>
      <h1 className="display mt-3 text-6xl sm:text-8xl">That page isn’t on the menu.</h1>
      <div className="mt-8 flex justify-center gap-3"><Button href="/">Home</Button><Button href="/menu" variant="paper">See the menu</Button></div>
    </section>
  );
}
