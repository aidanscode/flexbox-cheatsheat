import ThemeSelector from "./theme-selector";

export default function Navbar() {
  return (
    <nav className="text-2xl py-3 border border-b-black dark:border-b-gray-600">
      <div className="flex flex-row justify-between container mx-auto">
        <h1>Aidan's Flexbox Cheatsheat</h1>
        <ThemeSelector />
      </div>
    </nav>
  );
}
