import Rule from "../ui/rule";

export default function Display() {
  return (
    <Rule
      title="display"
      description="Makes itself a flex container"
      variants={[
        {
          exampleProps: {
            itemCount: 5,
            gradient: true,
            parentClasses: "flex",
            childClasses: "w-[10px]",
          },
          codeGroupProps: { css: "display: flex;", tailwindClass: "flex" },
        },
        {
          exampleProps: {
            itemCount: 5,
            gradient: true,
            parentClasses: "inline-flex",
            childClasses: "w-[10px]",
          },
          codeGroupProps: {
            css: "display: inline-flex;",
            tailwindClass: "inline-flex",
          },
        },
      ]}
    />
  );
}
