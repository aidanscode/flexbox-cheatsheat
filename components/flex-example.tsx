import { cn } from "@/lib/utils";

export type FlexExampleProps = {
  itemCount: number;
  gradient?: boolean;
  parentClasses: string;
  childClasses?: string;
  specificChildClasses?: Record<number, string>;
};

export default function FlexExample(props: FlexExampleProps) {
  return (
    <div
      className={cn(
        "gap-2 w-[80px] h-[80px] max-w-[80px] max-h-[80px] bg-neutral-200 dark:bg-gray-700",
        props.parentClasses,
      )}
    >
      {Array.from({ length: props.itemCount }, (_, i) => (
        <div
          key={i}
          className={cn(
            "bg-cyan-400",
            props.childClasses,
            props.specificChildClasses?.[i],
          )}
          style={{
            opacity: opacityForItem({
              index: i,
              totalItems: props.itemCount,
              gradient: !!props.gradient,
            }),
          }}
        />
      ))}
    </div>
  );
}

function opacityForItem({
  index,
  totalItems,
  gradient,
}: {
  index: number;
  totalItems: number;
  gradient: boolean;
}): number {
  const step = gradient ? 0.6 / (totalItems - 1) : 0;
  return 1 - index * step;
}
