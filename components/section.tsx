import { PropsWithChildren } from "react";

type SectionProps = { title: string };
export default function Section(props: PropsWithChildren<SectionProps>) {
  return (
    <div>
      <h2 className="text-3xl">{props.title}</h2>

      <div className="py-3" />

      <div className="grid md:grid-cols-3 gap-4">{props.children}</div>
    </div>
  );
}
