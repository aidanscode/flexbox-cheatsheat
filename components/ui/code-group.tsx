import Code from "./code";

export type CodeGroupProps = {
  css: string;
  tailwindClass: string;
};

export default function CodeGroup({ css, tailwindClass }: CodeGroupProps) {
  return (
    <div className="flex flex-col items-start justify-between">
      <Code value={css} />
      <Code value={tailwindClass} />
    </div>
  );
}
