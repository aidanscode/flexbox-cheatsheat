"use client";

export default function Code({ value }: { value: string }) {
  const handleClick = () => {
    navigator.clipboard.writeText(value);
  };

  return (
    <code
      onClick={() => handleClick()}
      className="bg-zinc-100 hover:bg-zinc-300 border border-zinc-200 text-zinc-700 dark:bg-zinc-800 hover:dark:bg-zinc-950 dark:border-zinc-900 p-2 dark:text-zinc-300 rounded-lg text-xs hover:cursor-pointer box-content"
    >
      {value}
    </code>
  );
}
