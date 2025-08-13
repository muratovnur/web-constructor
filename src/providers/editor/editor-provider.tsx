import React, {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
} from "react";
import type { EditorAction } from "./editor-actions";

export type EditorBtns =
  | "text"
  | "container"
  | "section"
  | "body"
  | "link"
  | "input"
  | null;

export interface EditorElement {
  id: string;
  styles: React.CSSProperties;
  name: string;
  type: EditorBtns;
  content:
    | EditorElement[]
    | {
        innerText?: string;
        value?: string;
        placeholder?: string;
        type?: string;
        href?: string;
      };
}

export interface Editor {
  elements: EditorElement[];
  selectedElement: EditorElement;
}

export interface EditorState {
  editor: Editor;
  history: HistoryState;
}

export interface HistoryState {
  history: Editor[];
  currentIndex: number;
}

const initialEditorState: EditorState["editor"] = {
  elements: [
    {
      id: "body",
      content: [],
      name: "Body",
      styles: {},
      type: "body",
    },
  ],
  selectedElement: {
    id: "",
    content: [],
    name: "",
    styles: {},
    type: null,
  },
};

const initialHistoryState: HistoryState = {
  history: [initialEditorState],
  currentIndex: 0,
};

const initialState: EditorState = {
  editor: initialEditorState,
  history: initialHistoryState,
};

const addAnElement = (
  editorArray: EditorElement[],
  action: EditorAction
): EditorElement[] => {
  if (action.type !== "ADD_ELEMENT") {
    throw Error("Invalid action type in ADD_ELEMENT editor state");
  }
  return editorArray.map((item) => {
    if (item.id === action.payload.containerId && Array.isArray(item.content)) {
      return {
        ...item,
        content: [...item.content, action.payload.elementDetails],
      };
    } else if (item.content && Array.isArray(item.content)) {
      return { ...item, content: addAnElement(item.content, action) };
    }
    return item;
  });
};

const updateAnElement = (
  editorArray: EditorElement[],
  action: EditorAction
): EditorElement[] => {
  if (action.type !== "UPDATE_ELEMENT") {
    throw Error("Invalid action type in UPDATE_ELEMENT editor state");
  }
  return editorArray.map((item) => {
    if (item.id === action.payload.elementDetails.id) {
      return { ...item, ...action.payload.elementDetails };
    } else if (item.content && Array.isArray(item.content)) {
      return { ...item, content: updateAnElement(item.content, action) };
    }
    return item;
  });
};

const deleteAnElement = (
  editorArray: EditorElement[],
  action: EditorAction
): EditorElement[] => {
  if (action.type !== "DELETE_ELEMENT") {
    throw Error("");
  }
  return editorArray.filter((item) => {
    if (item.id === action.payload.elementDetails.id) {
      return false;
    } else if (item.content && Array.isArray(item.content)) {
      item.content = deleteAnElement(item.content, action);
    }
    return true;
  });
};

const editorReducer = (
  state: EditorState = initialState,
  action: EditorAction
): EditorState => {
  switch (action.type) {
    case "ADD_ELEMENT":
      const updatedEditorState = {
        ...state.editor,
        elements: addAnElement(state.editor.elements, action),
      };

      const updatedHistory = [
        ...state.history.history.slice(0, state.history.currentIndex + 1),
        { ...updatedEditorState },
      ];

      const newEditorState = {
        ...state,
        editor: updatedEditorState,
        history: {
          ...state.history,
          history: updatedHistory,
          currentIndex: updatedHistory.length - 1,
        },
      };

      return newEditorState;

    case "UPDATE_ELEMENT":
      const updatedElements = updateAnElement(state.editor.elements, action);
      const isUpdatedElementSelected =
        state.editor.selectedElement.id === action.payload.elementDetails.id;
      const updatedEditorStateAfterUpdate = {
        ...state.editor,
        elements: updatedElements,
        selectedElement: isUpdatedElementSelected
          ? action.payload.elementDetails
          : {
              id: "",
              content: [],
              name: "",
              styles: {},
              type: null,
            },
      };

      const updatedHistoryAfterUpdate = {
        ...state.history.history.slice(0, state.history.currentIndex + 1),
        ...updatedEditorStateAfterUpdate,
      };

      const updatedEditor = {
        ...state,
        editor: updatedEditorStateAfterUpdate,
        history: {
          ...state.history,
          history: updatedHistoryAfterUpdate,
          currentIndex: updatedHistoryAfterUpdate.length - 1,
        },
      };
      return updatedEditor;

    case "DELETE_ELEMENT":
      const updatedElementsAfterDelete = deleteAnElement(
        state.editor.elements,
        action
      );

      const updatedEditorStateAfterDelete = {
        ...state.editor,
        elements: updatedElementsAfterDelete,
      };

      const updatedHistoryAfterDelete = {
        ...state.history.history.slice(0, state.history.currentIndex + 1),
        ...updatedEditorStateAfterDelete,
      };

      const editorAfterDelete = {
        ...state,
        editor: updatedEditorStateAfterDelete,
        history: {
          ...state.history,
          history: updatedHistoryAfterDelete,
          currentIndex: updatedHistoryAfterDelete.length - 1,
        },
      };

      return editorAfterDelete;
    case "CHANGE_CLICKED_ELEMENT":
      const clickedState = {
        ...state,
        editor: {
          ...state.editor,
          selectedElement: action.payload.elementDetails || {
            id: "",
            content: [],
            name: "",
            styles: {},
            type: null,
          },
        },
        history: {
          ...state.history,
          history: [
            ...state.history.history.slice(0, state.history.currentIndex + 1),
            { ...state.editor },
          ],
          currentIndex: state.history.currentIndex + 1,
        },
      };

      return clickedState;
    case "REDO":
      if (state.history.currentIndex < state.history.history.length - 1) {
        const nextIndex = state.history.currentIndex + 1;
        const nextEditorState = { ...state.history.history[nextIndex] };
        const redoState = {
          ...state,
          editor: nextEditorState,
          history: {
            ...state.history,
            currentIndex: nextIndex,
          },
        };
        return redoState;
      }
      return state;
    case "UNDO":
      if (state.history.currentIndex > 0) {
        const prevIndex = state.history.currentIndex - 1;
        const prevEditorState = { ...state.history.history[prevIndex] };
        const undoState = {
          ...state,
          editor: prevEditorState,
          history: {
            ...state.history,
            currentIndex: prevIndex,
          },
        };
        return undoState;
      }
      return state;
    default:
      return state;
  }
};

export interface EditorContextData {}

export const EditorContext = createContext<{
  state: EditorState;
  dispatch: Dispatch<EditorAction>;
}>({
  state: initialState,
  dispatch: () => undefined,
});

interface EditorProps {
  children: React.ReactNode;
}

const EditorProvider = (props: EditorProps) => {
  const [state, dispatch] = useReducer(editorReducer, initialState);

  return (
    <EditorContext.Provider value={{ state, dispatch }}>
      {props.children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw Error("useEditor must be used within the EditorProvider");
  }
  return context;
};

export default EditorProvider;
