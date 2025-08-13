import type { FC } from "react";
import type { EditorBtns } from "../../../providers/editor/editor-provider";

interface ContainerPlaceholderProps {}

const ContainerPlaceholder: FC<ContainerPlaceholderProps> = () => {
  const handleDragStart = (e: React.DragEvent, type: EditorBtns) => {
    if (type === null) return;
    e.dataTransfer.setData("componentType", type);
  };

  return (
    <div
      draggable
      className="placeholder-element"
      onDragStart={(e) => handleDragStart(e, "container")}
    >
      <div className="container-placeholder" />
    </div>
  );
};

export default ContainerPlaceholder;
