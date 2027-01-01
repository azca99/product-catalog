type Props = {
  message: string;
};

export default function StatusMessage({ message }: Props) {
    return <p className="status-message">{message}</p>;
}