import Alert from "@mui/material/Alert";

type Props = {
  message: string;
};

export default function ErrorMessage({ message }: Props) {
  return <Alert severity="error">{message}</Alert>;
}
