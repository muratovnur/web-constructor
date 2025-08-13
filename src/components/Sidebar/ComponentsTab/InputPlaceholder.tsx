import type { FC } from "react";
import type { EditorBtns } from "../../../providers/editor/editor-provider";

interface InputPlaceholderProps {}

const InputPlaceholder: FC<InputPlaceholderProps> = () => {
  const handleDragStart = (e: React.DragEvent, type: EditorBtns) => {
    if (type === null) return;
    e.dataTransfer.setData("componentType", type);
  };

  return (
    <div
      draggable
      className="placeholder-element"
      onDragStart={(e) => handleDragStart(e, "input")}
    >
      <input type="text" readOnly />
    </div>
  );
};

export default InputPlaceholder;
