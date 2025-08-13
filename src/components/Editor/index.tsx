import type { FC } from "react";
import { useEditor } from "../../providers/editor/editor-provider";
import Recursive from "./EditorComponents/Recursive";

interface EditorProps {}

const Editor: FC<EditorProps> = () => {
  const { state, dispatch } = useEditor();
  const handleClick = () => {
    dispatch({
      type: "CHANGE_CLICKED_ELEMENT",
      payload: {},
    });
  };
  return (
    <div className="editor" onClick={handleClick}>
      {Array.isArray(state.editor.elements) &&
        state.editor.elements.map((child) => (
          <Recursive key={child.id} element={child} />
        ))}
    </div>
  );
};

export default Editor;
