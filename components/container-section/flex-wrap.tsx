import Rule from "../ui/rule";

export default function FlexWrap() {
  return (
    <Rule
      title="flex-wrap"
      description="Wrapping rules"
      variants={[
        {
          exampleProps: {
            itemCount: 6,
            gradient: true,
            parentClasses: "flex flex-nowrap",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "flex-wrap: nowrap;",
            tailwindClass: "flex-nowrap",
          },
        },
        {
          exampleProps: {
            itemCount: 6,
            gradient: true,
            parentClasses: "flex flex-wrap",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "flex-wrap: wrap;",
            tailwindClass: "flex-wrap",
          },
        },
        {
          exampleProps: {
            itemCount: 6,
            gradient: true,
            parentClasses: "flex flex-wrap-reverse",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "flex-wrap: wrap-reverse;",
            tailwindClass: "flex-wrap-reverse",
          },
        },
      ]}
    />
  );
}
