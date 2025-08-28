export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-4 mt-8">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Marcia Coaching. Todos los derechos reservados.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <a href="#" className="hover:text-gray-400">Privacidad</a>
          <a href="#" className="hover:text-gray-400">Términos</a>
        </div>
      </div>
    </footer>
  );
}
