import type { FC } from "react";
import ComponentsTab from "./ComponentsTab";

interface Props {}

const Sidebar: FC<Props> = () => {
  return (
    <div className="sidebar">
      <ComponentsTab />
    </div>
  );
};

export default Sidebar;
