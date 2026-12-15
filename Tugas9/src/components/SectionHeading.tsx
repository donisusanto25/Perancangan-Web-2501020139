type SectionHeadingProps = { kicker: string; title: string; detail: string }
export default function SectionHeading({ kicker, title, detail }: SectionHeadingProps) {
  return <div className="section-heading"><p className="eyebrow">{kicker}</p><h2>{title}</h2><p className="section-detail">{detail}</p></div>
}