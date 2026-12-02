import Link from 'next/link';

export const metadata = {
  title: '404 - Página no encontrada',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto py-16 text-center space-y-4">
      <p className="text-7xl md:text-8xl font-extrabold text-[#167a36]" aria-hidden="true">
        404
      </p>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
        Error 404: Página no encontrada
      </h1>
      <p className="text-gray-700">
        La página que buscas no existe o fue movida.
      </p>
      <Link
        href="/"
        className="inline-block bg-[#167a36] hover:bg-green-700 text-white font-semibold py-2 px-5 rounded transition"
      >
        Volver al inicio
      </Link>
    </div>
  );
}