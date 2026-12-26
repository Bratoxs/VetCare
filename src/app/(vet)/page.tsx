import { fontHeading, fontSans } from "@/config/fonts";

export default function Home() {
  return (
    <div className="">
      <main className="">
        <h1 className={fontHeading.variable}>Hola Mundo</h1>
        <p className={fontSans.variable}>Bienvenido a nuestro sitio web</p>
      </main>
    </div>
  );
}
