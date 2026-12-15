import { BRAND } from "@/lib/constants";

export function Founder() {
  return (
    <div className="founder">
      <strong>{BRAND.founder.name}</strong>
      <span>{BRAND.founder.jobTitle}</span>
    </div>
  );
}
