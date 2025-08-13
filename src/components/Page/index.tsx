import type { FC } from "react";
import EditorProvider from "../../providers/editor/editor-provider";
import Editor from "../Editor";
import Sidebar from "../Sidebar";

interface PageProps {}

const Page: FC<PageProps> = () => {
  return (
    <EditorProvider>
      <div className="page">
        <Editor />
        <Sidebar />
      </div>
    </EditorProvider>
  );
};

export default Page;
