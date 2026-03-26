export default function TopBar() {
  return (
    <div className="border-b border-gray-border">
      <div className="max-w-[680px] mx-auto px-4 py-3 flex items-center justify-between">
        <span className="text-sm text-gray">
          Powered by{" "}
          <span className="font-bold text-dark">Trackstar</span>
        </span>
        <a
          href="https://trackstar.art"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-gray hover:text-purple transition-colors"
        >
          trackstar.art
        </a>
      </div>
    </div>
  );
}
