interface Props {
  list: TodoItem[];
}

interface TodoItem {
  id: number;
  title: string;
}

export const Todolist = ({ list }: Props) => {
  return (
    <ul>
      {list.map((el) => (
        <li key={el.id}>{el.title}</li>
      ))}
    </ul>
  );
};
