import Rule from "../ui/rule";

export default function Grow() {
  return (
    <Rule
      title="Flex Grow"
      description="How the child should expand on-axis relative to others"
      variants={[
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex",
            childClasses: "min-w-[10px]",
            specificChildClasses: { 0: "grow-1", 1: "grow-2", 2: "grow-3" },
          },
          codeGroupProps: {
            css: "flex-grow: <number>;",
            tailwindClass: "grow-<number>",
          },
        },
      ]}
    />
  );
}
