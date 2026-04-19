interface Props {
  score: number;
}

export const Count = ({ score }: Props) => {
  return <p>Score: {score}</p>;
};
