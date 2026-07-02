import FlexExample, { FlexExampleProps } from "../flex-example";
import type { CodeGroupProps } from "./code-group";
import CodeGroup from "./code-group";

type RuleVariant = {
  exampleProps: FlexExampleProps;
  codeGroupProps: CodeGroupProps;
};

export default function Rule({
  title,
  description,
  variants,
}: {
  title: string;
  description: string;
  variants: RuleVariant[];
}) {
  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-lg">{title}</h3>
      <h6 className="text-sm">{description}</h6>
      {variants.map((variant, i) => (
        <div key={i} className="flex flex-row gap-2 items-stretch">
          <FlexExample {...variant.exampleProps} />
          <CodeGroup {...variant.codeGroupProps} />
        </div>
      ))}
    </div>
  );
}
