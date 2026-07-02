import Rule from "../ui/rule";

export default function AlignItems() {
  return (
    <Rule
      title="align-items"
      description="How elements are positioned along the cross axis"
      variants={[
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex items-start",
            childClasses: "h-[10px] w-[10px]",
          },
          codeGroupProps: {
            css: "align-items: flex-start;",
            tailwindClass: "items-start",
          },
        },
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex items-center",
            childClasses: "h-[10px] w-[10px]",
          },
          codeGroupProps: {
            css: "align-items: center;",
            tailwindClass: "items-center",
          },
        },
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex items-end",
            childClasses: "h-[10px] w-[10px]",
          },
          codeGroupProps: {
            css: "align-items: flex-end;",
            tailwindClass: "items-end",
          },
        },
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex items-baseline",
            childClasses: "h-[10px] w-[10px]",
          },
          codeGroupProps: {
            css: "align-items: baseline;",
            tailwindClass: "items-baseline",
          },
        },
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex items-stretch",
            childClasses: "min-h-[10px] flex-[0_0_10%]",
          },
          codeGroupProps: {
            css: "align-items: stretch;",
            tailwindClass: "items-stretch",
          },
        },
      ]}
    />
  );
}
