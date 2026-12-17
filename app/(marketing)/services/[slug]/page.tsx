import { notFound } from "next/navigation";
import { metadataFor } from "@/lib/marketing";
import { HotelService } from "../HotelService";
import { guides } from "./guides";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(guides).map(slug => ({slug}));
}

type Props = {params: Promise<{slug:string}>};

async function getSlug({params}: Props) {
  const {slug} = await params;
  if (!Object.hasOwn(guides, slug)) notFound();
  return slug as keyof typeof guides;
}

export async function generateMetadata(props: Props) {
  return metadataFor(`/services/${await getSlug(props)}`);
}

export default async function Page(props: Props) {
  const slug = await getSlug(props);
  const {intro, steps, prompt, example} = guides[slug];
  return (
    <HotelService path={`/services/${slug}`} intro={intro} prompt={prompt}>
      {steps.map(([heading, text]) => (
        <div key={heading}>
          <h3>{heading}</h3>
          <p>{text}</p>
        </div>
      ))}
      <div className="example">
        <div className="eyebrow">Hotel example</div>
        <p>{example}</p>
      </div>
    </HotelService>
  );
}
