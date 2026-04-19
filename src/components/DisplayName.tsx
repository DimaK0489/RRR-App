interface Props {
  title: string;
}

export const DisplayName = ({ title }: Props) => {
  return <h3>{title}</h3>;
};
