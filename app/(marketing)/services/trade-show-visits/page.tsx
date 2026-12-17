import { TradePlanner } from "./TradePlanner";
import { metadataFor } from "@/lib/marketing";
import { HotelService } from "../HotelService";
const path = "/services/trade-show-visits";
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <HotelService
      path={path}
      planner={<TradePlanner />}
      intro="Meet travel agents, tour operators and event planners who can bring groups to your property. We help you shortlist events, prepare rates and follow up on the dates buyers request."
      prompt="Share the event you have in mind, your room count and the types of groups you can host."
    >
      <h3>Choose an event and agree who attends</h3>
      <p>
        We review the event audience and shortlist travel agents, tour operators
        or corporate planners who sell trips to your destination. Before you
        commit, we agree who will attend and what travel and event costs you
        approve.
      </p>
      <h3>Prepare for buyer meetings</h3>
      <p>
        We put together a concise property profile with room types, access,
        group capacity and meal plans. You approve the rates, validity dates and
        terms we can discuss with each buyer.
      </p>
      <h3>Follow up with a specific offer</h3>
      <p>
        After the show, we organise contacts by requested dates, room count and
        next action. An operator asking about a weekday tour gets a relevant
        quote and a follow-up date.
      </p>
    </HotelService>
  );
}
