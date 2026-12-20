interface Props {
  index: string;
  title: string;
}

export default function SectionHeading({ index, title }: Props) {
  return (
    <div className="section-heading">
      <span className="section-index">{index}</span>
      <h2>{title}</h2>
      <span className="section-rule" aria-hidden="true" />
    </div>
  );
}
