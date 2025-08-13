import type { FC } from "react";
import {
  useEditor,
  type EditorElement,
} from "../../../../providers/editor/editor-provider";
import clsx from "clsx";

interface InputComponentProps {
  element: EditorElement;
}

const InputComponent: FC<InputComponentProps> = ({ element }) => {
  const { state, dispatch } = useEditor();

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
      // style={element.styles}
      className={clsx("input-component", {
        "editor-component-selected":
          state.editor.selectedElement.id === element.id,
      })}
      onClick={handleOnClickBody}
    >
      {!Array.isArray(element.content) && (
        <input
          type={element.content.type}
          placeholder={element.content.placeholder}
        />
      )}
    </div>
  );
};

export default InputComponent;
