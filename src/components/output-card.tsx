import { ReactNode } from "react";
import { CopyButton } from "@/components/copy-button";

type OutputCardProps = {
  title: string;
  value: string;
  children?: ReactNode;
};

export function OutputCard({ title, value, children }: OutputCardProps) {
  return (
    <article className="output-card">
      <div className="output-card-header">
        <h3>{title}</h3>
        <CopyButton value={value} />
      </div>
      {children ?? <p className="output-copy">{value}</p>}
    </article>
  );
}
