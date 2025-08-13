import type { FC } from "react";
import type { EditorBtns } from "../../../providers/editor/editor-provider";
import TextPlaceholder from "./TextPlaceholder";
import InputPlaceholder from "./InputPlaceholder";
import ContainerPlaceholder from "./ContainerPlaceholder";
interface ComponentsTabProps {}

interface ComponentElement {
  Component: React.ReactNode;
  label: string;
  id: EditorBtns;
  group: "layout" | "elements";
}

const ComponentsTab: FC<ComponentsTabProps> = () => {
  const elements: ComponentElement[] = [
    {
      Component: <TextPlaceholder />,
      label: "Text",
      id: "text",
      group: "elements",
    },
    {
      Component: <ContainerPlaceholder />,
      label: "Container",
      id: "container",
      group: "layout",
    },
    {
      Component: <InputPlaceholder />,
      label: "Input",
      id: "input",
      group: "elements",
    },
  ];
  return (
    <>
      <div className="sidebar-block">
        {elements
          .filter((element) => element.group === "layout")
          .map((element) => (
            <div key={element.id} className="">
              {element.Component} <span className="label">{element.label}</span>
            </div>
          ))}
      </div>
      <div className="sidebar-block">
        {elements
          .filter((element) => element.group === "elements")
          .map((element) => (
            <div key={element.id} className="sidebar-block-element">
              {element.Component} <span className="label">{element.label}</span>
            </div>
          ))}
      </div>
    </>
  );
};

export default ComponentsTab;
