import type { FC } from "react";
import type { EditorBtns } from "../../../providers/editor/editor-provider";

interface TextPlaceholderProps {}

const TextPlaceholder: FC<TextPlaceholderProps> = () => {
  const handleDragStart = (e: React.DragEvent, type: EditorBtns) => {
    if (type === null) return;
    e.dataTransfer.setData("componentType", type);
  };

  return (
    <div
      draggable
      className="placeholder-element"
      onDragStart={(e) => handleDragStart(e, "text")}
    >
      T
    </div>
  );
};

export default TextPlaceholder;
