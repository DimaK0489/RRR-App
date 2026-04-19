interface Props {
  name: string;
  age: number;
  isMan: boolean;
}

interface UsersProps {
  user: Props;
}

export const Users = ({ user }: UsersProps) => {
  const gender = user.isMan ? "Man" : "Woomen";
  return (
    <div>
      User: {user.name} ~~ {user.age} ~~ {gender}
    </div>
  );
};
