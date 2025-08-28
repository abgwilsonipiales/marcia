import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          Marcia Coaching
        </Link>
        <ul className="flex space-x-4">
          <li>
            <Link href="/servicios" className="hover:text-blue-200">
              Servicios
            </Link>
          </li>
          <li>
            <Link href="/productos" className="hover:text-blue-200">
              Productos
            </Link>
          </li>
          <li>
            <Link href="/cursos" className="hover:text-blue-200">
              Cursos
            </Link>
          </li>
          <li>
            <Link href="/blog" className="hover:text-blue-200">
              Blog
            </Link>
          </li>
          <li>
            <Link href="/contacto" className="hover:text-blue-200">
              Contacto
            </Link>
          </li>
          <li>
            <Link href="/dashboard/cliente" className="hover:text-blue-200">
              Mi Cuenta
            </Link>
          </li>
          <li>
            <Link href="/dashboard/admin" className="hover:text-blue-200">
              Admin
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
