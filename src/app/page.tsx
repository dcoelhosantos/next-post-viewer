import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home - Aula Next JS do zero!",
  description: "Aprendendo Next JS do zero com Sujeito Programador!",
  openGraph: {
    title: "Aprendendo Next JS com Sujeito no youtube!",
    description: "Aprendendo Next JS do zero com Sujeito Programador!",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

//número aleatório seria gerado uma só vez dps da build do projeto
//com essa linha um número novo é gerado se o usuário recarregar a página dps de 60s
export const revalidate = 60;

export default function Home() {
  const randomNumber = Math.random() * 10;

  return (
    <div>
      <h1 className="text-4xl font-bold text-center my-4">Página HOME</h1>
      <h2 className="px-2 text-center">Número gerado: {randomNumber}</h2>
    </div>
  );
}
