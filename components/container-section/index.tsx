import Section from "../section";
import AlignContent from "./align-content";
import AlignItems from "./align-items";
import Display from "./display";
import FlexDirection from "./flex-direction";
import FlexWrap from "./flex-wrap";
import JustifyContent from "./justify-content";

export default function ContainerSection() {
  return (
    <Section title="Container">
      <Display />
      <FlexDirection />
      <FlexWrap />
      <JustifyContent />
      <AlignItems />
      <AlignContent />
    </Section>
  );
}
