export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 px-6 bg-white/5 backdrop-blur-sm border-t border-gray-200">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-sm text-gray-600 font-medium tracking-wide">
          © {currentYear} Homoloy Turung. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
