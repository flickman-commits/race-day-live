export default function Footer() {
  return (
    <footer className="border-t border-gray-border py-8 text-center">
      <p className="text-sm text-gray">
        Built by{" "}
        <span className="font-bold text-dark">Trackstar</span> —
        Celebrating athletic achievement.
      </p>
      <p className="text-xs text-gray-light mt-2">
        &copy; {new Date().getFullYear()} Trackstar &middot;{" "}
        <a
          href="https://trackstar.art"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-purple transition-colors"
        >
          trackstar.art
        </a>
      </p>
    </footer>
  );
}
