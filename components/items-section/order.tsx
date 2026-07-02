import Rule from "../ui/rule";

export default function Order() {
  return (
    <Rule
      title="Order"
      description="Explicitly set order of an item relative to others"
      variants={[
        {
          exampleProps: {
            itemCount: 3,
            parentClasses: "flex",
            childClasses: "w-[10px]",
            specificChildClasses: { 0: "order-5 bg-red-400" },
          },
          codeGroupProps: {
            css: "order: <number>;",
            tailwindClass: "order-<number>",
          },
        },
      ]}
    />
  );
}
