import Rule from "../ui/rule";

export default function Shrink() {
  return (
    <Rule
      title="Flex Shrink"
      description="How the child should shrink on-axis relative to others, as needed"
      variants={[
        {
          exampleProps: {
            itemCount: 2,
            parentClasses: "flex",
            childClasses: "min-w-[10px] basis-[100%]",
            specificChildClasses: { 1: "shrink-2" },
          },
          codeGroupProps: {
            css: "flex-shrink: <number>;",
            tailwindClass: "basis-<number>",
          },
        },
      ]}
    />
  );
}
