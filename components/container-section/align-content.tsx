import Rule from "../ui/rule";

export default function AlignContent() {
  return (
    <Rule
      title="align-content"
      description="Like align-items, but applies when there is more than one line of content"
      variants={[
        {
          exampleProps: {
            itemCount: 7,
            parentClasses: "flex flex-wrap content-start",
            childClasses: "w-[10px] h-[10px]",
          },
          codeGroupProps: {
            css: "align-content: flex-start;",
            tailwindClass: "content-start",
          },
        },
        {
          exampleProps: {
            itemCount: 7,
            parentClasses: "flex flex-wrap content-center",
            childClasses: "w-[10px] h-[10px]",
          },
          codeGroupProps: {
            css: "align-content: center;",
            tailwindClass: "content-center",
          },
        },
        {
          exampleProps: {
            itemCount: 7,
            parentClasses: "flex flex-wrap content-end",
            childClasses: "w-[10px] h-[10px]",
          },
          codeGroupProps: {
            css: "align-content: flex-end;",
            tailwindClass: "content-end",
          },
        },
        {
          exampleProps: {
            itemCount: 7,
            parentClasses: "flex flex-wrap content-between",
            childClasses: "w-[10px] h-[10px]",
          },
          codeGroupProps: {
            css: "align-content: space-between;",
            tailwindClass: "content-between",
          },
        },
        {
          exampleProps: {
            itemCount: 7,
            parentClasses: "flex flex-wrap content-around",
            childClasses: "w-[10px] h-[10px]",
          },
          codeGroupProps: {
            css: "align-content: space-around;",
            tailwindClass: "content-around",
          },
        },
        {
          exampleProps: {
            itemCount: 7,
            parentClasses: "flex flex-wrap content-stretch",
            childClasses: "w-[10px] min-h-[10px]",
          },
          codeGroupProps: {
            css: "align-content: stretch;",
            tailwindClass: "content-stretch",
          },
        },
      ]}
    />
  );
}
