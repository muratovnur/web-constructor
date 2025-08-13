import type { FC } from "react";
import { useEditor } from "../../../providers/editor/editor-provider";

interface DesignTabProps {}

const DesignTab: FC<DesignTabProps> = () => {
  const { state, dispatch } = useEditor();

  const handleChangeCustomValues = (e: any) => {
    dispatch({
      type: "UPDATE_ELEMENT",
      payload: {
        elementDetails: {
          ...state.editor.selectedElement,
          content: {
            ...state.editor.selectedElement.content,
            ...{ [e.target.id]: e.target.value },
          },
        },
      },
    });
  };

  const handleOnChange = () => {};
  return (
    <div className="">
      {state.editor.selectedElement.type === "link" &&
        !Array.isArray(state.editor.selectedElement.content) && (
          <div>
            <p>Link path</p>
            <input
              id="href"
              onChange={handleChangeCustomValues}
              value={state.editor.selectedElement.content.href}
            />
          </div>
        )}

      <div>
        <p>Color</p>
        <input
          id="color"
          onChange={handleOnChange}
          value={state.editor.selectedElement.styles.color}
        />
      </div>
    </div>
  );
};

export default DesignTab;
