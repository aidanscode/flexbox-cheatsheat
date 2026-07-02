import Rule from "../ui/rule";

export default function AlignSelf() {
  return (
    <Rule
      title="Align Self"
      description="Individual alignment"
      variants={[
        {
          exampleProps: {
            itemCount: 4,
            parentClasses: "flex items-end",
            childClasses: "h-[10px] w-[10px]",
            specificChildClasses: { 1: "self-start" },
          },
          codeGroupProps: {
            css: "align-self: flex-start;",
            tailwindClass: "self-start",
          },
        },
        {
          exampleProps: {
            itemCount: 4,
            parentClasses: "flex items-end",
            childClasses: "h-[10px] w-[10px]",
            specificChildClasses: { 1: "self-center" },
          },
          codeGroupProps: {
            css: "align-self: center;",
            tailwindClass: "self-center",
          },
        },
        {
          exampleProps: {
            itemCount: 4,
            parentClasses: "flex items-center",
            childClasses: "h-[10px] w-[10px]",
            specificChildClasses: { 1: "self-end" },
          },
          codeGroupProps: {
            css: "align-self: flex-end;",
            tailwindClass: "self-end",
          },
        },
        {
          exampleProps: {
            itemCount: 4,
            parentClasses: "flex items-center",
            childClasses: "min-h-[10px] w-[10px]",
            specificChildClasses: { 1: "self-stretch" },
          },
          codeGroupProps: {
            css: "align-self: stretch;",
            tailwindClass: "self-stretch",
          },
        },
      ]}
    />
  );
}
