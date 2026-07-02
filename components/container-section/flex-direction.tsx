import Rule from "../ui/rule";

export default function FlexDirection() {
  return (
    <Rule
      title="flex-direction"
      description="Defines the main axis and order"
      variants={[
        {
          exampleProps: {
            itemCount: 5,
            gradient: true,
            parentClasses: "flex flex-row",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "flex-direction: row;",
            tailwindClass: "flex-row",
          },
        },
        {
          exampleProps: {
            itemCount: 5,
            gradient: true,
            parentClasses: "flex flex-row-reverse",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "flex-direction: row-reverse;",
            tailwindClass: "flex-row-reverse",
          },
        },
        {
          exampleProps: {
            itemCount: 5,
            gradient: true,
            parentClasses: "flex flex-col",
            childClasses: "h-[10px]",
          },
          codeGroupProps: {
            css: "flex-direction: column;",
            tailwindClass: "flex-col",
          },
        },
        {
          exampleProps: {
            itemCount: 5,
            gradient: true,
            parentClasses: "flex flex-col-reverse",
            childClasses: "h-[10px]",
          },
          codeGroupProps: {
            css: "flex-direction: column-reverse;",
            tailwindClass: "flex-col-reverse",
          },
        },
      ]}
    />
  );
}
