import Section from "../section";
import AlignSelf from "./align-self";
import Basis from "./basis";
import Grow from "./grow";
import Order from "./order";
import Shrink from "./shrink";

export default function ItemsSection() {
  return (
    <Section title="Items">
      <Order />
      <Grow />
      <Basis />
      <Shrink />
      <AlignSelf />
    </Section>
  );
}
