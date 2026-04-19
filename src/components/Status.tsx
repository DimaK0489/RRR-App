interface Props {
  isOnline: boolean;
}

export const Status = ({ isOnline }: Props) => {
  return <p>Status: {isOnline ? "Active" : "Offline"}</p>;
};
