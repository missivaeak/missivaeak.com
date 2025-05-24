type Props = {
  content: String;
};

export default function Footer({ content }: Props) {
  return (
    <div className="footer">
      <p>{content}</p>
    </div>
  );
}
