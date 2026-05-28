import { Flap } from "./Flap";
import { pad } from "@/lib/charset";

type Props = {
  value: string;
  width: number;
  className?: string;
};

export function FlapText({ value, width, className }: Props) {
  const padded = pad(value, width);
  return (
    <span className={`flap-text ${className ?? ""}`}>
      {Array.from(padded).map((c, i) => (
        <Flap key={i} char={c} delay={i * 18} />
      ))}
    </span>
  );
}
