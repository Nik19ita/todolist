import { FC, FormEvent, useRef, useState } from "react";
import styles from "./Input.module.scss";

interface IInputProp {
  addItem: (inputValue: string) => void;
}

const Input: FC<IInputProp> = ({ addItem }) => {
  const [inputValue, setInputValue] = useState("");
  const refInput = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = inputValue.trim();
    if (!text) return;

    addItem(text);
    setInputValue("");
    refInput.current?.focus();
  };

  return (
    <form className={styles.wraper} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="What needs to be done?"
        value={inputValue}
        aria-label="New task"
        onChange={(e) => setInputValue(e.target.value)}
        ref={refInput}
        data-testid="input"
      />
      {inputValue !== "" && (
        <button
          className={styles.button}
          type="submit"
          data-testid="button-add"
        >
          Add
        </button>
      )}
    </form>
  );
};

export default Input;
