export type UserCardProps = {
  name: string;
  age: number;
  isOnline: boolean;
  handleClick:(e:React.MouseEvent<HTMLButtonElement, MouseEvent>)=>void;
}
