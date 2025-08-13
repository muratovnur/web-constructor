import type { FC } from "react";
import {
  useEditor,
  type EditorBtns,
  type EditorElement,
} from "../../../../providers/editor/editor-provider";
import clsx from "clsx";
import { defaultStyles } from "../../../../lib/constants";
import Recursive from "../Recursive";

interface ContainerProps {
  element: EditorElement;
}

const Container: FC<ContainerProps> = ({ element }) => {
  const { id, content, styles, type } = element;
  const { state, dispatch } = useEditor();

  const handleOnDrop = (e: React.DragEvent) => {
    e.stopPropagation();
    const componentType = e.dataTransfer.getData("componentType") as EditorBtns;
    switch (componentType) {
      case "container":
        dispatch({
          type: "ADD_ELEMENT",
          payload: {
            containerId: id,
            elementDetails: {
              content: [],
              id: Date.now().toString(),
              name: "Container",
              styles: {
                ...defaultStyles,
              },
              type: "container",
            },
          },
        });
        break;
      case "input":
        dispatch({
          type: "ADD_ELEMENT",
          payload: {
            containerId: id,
            elementDetails: {
              content: { placeholder: "Input element", type: "text" },
              id: Date.now().toString(),
              name: "Input",
              styles: { ...defaultStyles },
              type: "input",
            },
          },
        });
        break;
      case "text":
        dispatch({
          type: "ADD_ELEMENT",
          payload: {
            containerId: id,
            elementDetails: {
              content: { innerText: "Text el" },
              id: Date.now().toString(),
              name: "Text",
              styles: {
                color: "black",
                ...defaultStyles,
              },
              type: "text",
            },
          },
        });
        break;
      default:
        break;
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragStart = (e: React.DragEvent, type: string) => {
    if (type === "body") return;
    e.dataTransfer.setData("componentType", type);
  };

  const handleOnClickBody = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({
      type: "CHANGE_CLICKED_ELEMENT",
      payload: {
        elementDetails: element,
      },
    });
  };

  return (
    <div
      style={styles}
      className={clsx("container-default", {
        container: type === "container",
        "editor-component-selected":
          state.editor.selectedElement.id === element.id,
      })}
      onDrop={(e) => handleOnDrop(e)}
      onDragOver={handleDragOver}
      draggable={type !== "body"}
      onDragStart={(e) => handleDragStart(e, id)}
      onClick={handleOnClickBody}
    >
      {Array.isArray(content) &&
        content.map((child) => <Recursive key={child.id} element={child} />)}
    </div>
  );
};

export default Container;
