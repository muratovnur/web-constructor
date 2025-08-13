import type { FC } from "react";
import type { EditorElement } from "../../../../providers/editor/editor-provider";
import TextComponent from "../TextComponent";
import Container from "../Container";
import InputComponent from "../InputComponent";

interface Props {
  element: EditorElement;
}

const Recursive: FC<Props> = ({ element }) => {
  switch (element.type) {
    case "text":
      return <TextComponent element={element}></TextComponent>;
    case "input":
      return <InputComponent element={element}></InputComponent>;
    case "body":
    case "container":
      return <Container element={element}></Container>;
    default:
      return null;
  }
};

export default Recursive;
