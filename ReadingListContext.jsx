import { createContext, useContext, useEffect, useReducer } from "react";

const ReadingListContext = createContext(null);
const STORAGE_KEY = "readingList";

function loadReadingList() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK": {
      const book = action.payload;
      if (!book?.id || state.some((item) => item.id === book.id)) return state;
      return [...state, book];
    }
    case "REMOVE_BOOK":
      return state.filter((book) => book.id !== action.payload);
    case "CLEAR_LIST":
      return [];
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    loadReadingList
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList));
  }, [readingList]);

  const addBook = (book) => dispatch({ type: "ADD_BOOK", payload: book });
  const removeBook = (bookId) =>
    dispatch({ type: "REMOVE_BOOK", payload: bookId });
  const clearList = () => dispatch({ type: "CLEAR_LIST" });

  return (
    <ReadingListContext.Provider
      value={{ readingList, count: readingList.length, addBook, removeBook, clearList, dispatch }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error("useReadingList must be used inside ReadingListProvider");
  }
  return context;
}
