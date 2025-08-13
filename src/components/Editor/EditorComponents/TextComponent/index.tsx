import type { FC } from "react";
import {
  useEditor,
  type EditorElement,
} from "../../../../providers/editor/editor-provider";
import clsx from "clsx";

interface TextComponentProps {
  element: EditorElement;
}

const TextComponent: FC<TextComponentProps> = ({ element }) => {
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
      className={clsx("text-component", {
        "editor-component-selected":
          state.editor.selectedElement.id === element.id,
      })}
      onClick={handleOnClickBody}
    >
      <span
        onBlur={(e) => {
          const spanElement = e.target as HTMLSpanElement;
          dispatch({
            type: "UPDATE_ELEMENT",
            payload: {
              elementDetails: {
                ...element,
                content: { innerText: spanElement.innerText },
              },
            },
          });
        }}
      >
        {!Array.isArray(element.content) && element.content.innerText}
      </span>
    </div>
  );
};

export default TextComponent;
