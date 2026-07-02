import Rule from "../ui/rule";

export default function Basis() {
  return (
    <Rule
      title="Flex Basis"
      description="The initial size of an element before space is distributed"
      variants={[
        {
          exampleProps: {
            itemCount: 2,
            parentClasses: "flex",
            childClasses: "min-w-[10px]",
            specificChildClasses: { 0: "basis-[10%]", 1: "basis-[50%]" },
          },
          codeGroupProps: {
            css: "flex-basis: <number>;",
            tailwindClass: "basis-<number/full/auto/[breakpoint]>",
          },
        },
      ]}
    />
  );
}
