import { metadataFor } from "@/lib/marketing";
import { HotelService } from "../HotelService";
const path = "/services/performance-marketing";
export const metadata = metadataFor(path);

export default function Page() {
  return (
    <HotelService
      path={path}
      intro="Which campaign actually filled your rooms? We connect Google and Meta ad spend to calls, WhatsApp conversations and confirmed stays wherever your booking records allow."
      prompt="Share your target dates, current advertising budget and how your team records bookings."
    >
      <h3>Set a booking target</h3>
      <p>
        Choose the dates and room types you want to sell. We use your room rate,
        typical length of stay and costs to agree how much you can spend to win
        a booking.
      </p>
      <h3>Compare enquiries with reservations</h3>
      <p>
        We label campaign links and help your team record where each booking
        came from. We check for duplicate enquiries and cancellations, and keep
        bookings with an unknown source separate.
      </p>
      <h3>Decide where to spend next</h3>
      <p>
        Suppose an Ooty hotel spends ₹6,000 on ads in Chennai and confirms four
        stays. That works out to ₹1,500 per booking. We compare the room revenue
        and costs of those stays with other campaigns before recommending a
        budget change.
      </p>
    </HotelService>
  );
}
