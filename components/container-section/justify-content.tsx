import Rule from "../ui/rule";

export default function JustifyContent() {
  return (
    <Rule
      title="justify-content"
      description="How elements are spaced along the main axis"
      variants={[
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex justify-start",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "justify-content: flex-start;",
            tailwindClass: "justify-start",
          },
        },
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex justify-center",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "justify-content: center;",
            tailwindClass: "justify-center",
          },
        },
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex justify-end",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "justify-content: flex-end;",
            tailwindClass: "justify-end",
          },
        },
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex justify-around",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "justify-content: space-around;",
            tailwindClass: "justify-around",
          },
        },
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex justify-between",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "justify-content: space-between;",
            tailwindClass: "justify-between",
          },
        },
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex justify-evenly",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "justify-content: space-evenly;",
            tailwindClass: "justify-evenly",
          },
        },
      ]}
    />
  );
}
