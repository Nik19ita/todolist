import { useState } from "react";
import getListForRender from "../../helpers/getListForRender";
import typeItem from "../../type/typeItem";
import typeStateTodo from "../../type/typeStateTodo";
import Button from "../Button/Button";
import Input from "../Input/Input";
import List from "../List/List";
import styles from "./Todo.module.scss";

const Todo = () => {
  const [list, setList] = useState<typeItem[]>([]);
  const [activeNavButton, setActiveNavButton] = useState<typeStateTodo>("all");

  const addItem = (inputValue: string) => {
    setList((list) => [
      ...list,
      {
        id: Date.now(),
        text: inputValue,
        done: false,
      },
    ]);
  };

  const toggleItem = (id: number) => {
    setList((items) =>
      items.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const remaining = list.filter((item) => !item.done).length;

  const clearListCompleted = () => {
    setList((items) => items.filter((item) => !item.done));
  };

  return (
    <div className={styles.todo}>
      <Input addItem={addItem} />
      <List
        list={getListForRender(activeNavButton, list)}
        toggleItem={toggleItem}
      />

      <div className={styles.bottom}>
        <p>{`${remaining} ${remaining === 1 ? "item" : "items"} left`}</p>

        <div className={styles.buttons}>
          <Button
            name="all"
            active={activeNavButton}
            onClick={() => setActiveNavButton("all")}
            text="All"
          />
          <Button
            name="active"
            active={activeNavButton}
            onClick={() => setActiveNavButton("active")}
            text="Active"
          />

          <Button
            name="completed"
            active={activeNavButton}
            onClick={() => setActiveNavButton("completed")}
            text="Completed"
          />
        </div>

        <Button onClick={clearListCompleted} text="Clear completed" />
      </div>
    </div>
  );
};

export default Todo;
