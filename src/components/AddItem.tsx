interface Props {
  handleCall: (item: string) => void;
}

export const AddItem = ({ handleCall }: Props) => {
  return (
    <button style={{ padding: 10 }} onClick={() => handleCall("New User")}>
      Add
    </button>
  );
};
