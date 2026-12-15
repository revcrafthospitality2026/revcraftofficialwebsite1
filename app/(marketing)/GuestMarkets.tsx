import { ChevronDown, MapPin } from "lucide-react";

export const regions = {
  Karnataka: [
    "Bengaluru",
    "Mysuru",
    "Mangaluru",
    "Udupi",
    "Manipal",
    "Hassan",
    "Shivamogga",
    "Davanagere",
    "Hubballi",
    "Dharwad",
    "Belagavi",
    "Tumakuru",
  ],
  "Tamil Nadu": [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Salem",
    "Tiruchirappalli",
    "Tiruppur",
    "Erode",
    "Hosur",
    "Vellore",
    "Tirunelveli",
  ],
  "Andhra Pradesh": [
    "Visakhapatnam",
    "Vijayawada",
    "Guntur",
    "Tirupati",
    "Nellore",
    "Rajahmundry",
    "Kakinada",
    "Kurnool",
    "Anantapur",
    "Kadapa",
  ],
  "North India": [
    "Delhi",
    "Gurugram",
    "Noida",
    "Ghaziabad",
    "Faridabad",
    "Chandigarh",
    "Jaipur",
    "Lucknow",
    "Agra",
    "Kanpur",
    "Amritsar",
    "Ludhiana",
    "Dehradun",
    "Varanasi",
  ],
  Telangana: ["Hyderabad"],
};
export type Region = keyof typeof regions;
export const popular = [
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Mysuru",
  "Coimbatore",
  "Vijayawada",
  "Delhi",
];
export function regionOf(city: string) {
  return (Object.keys(regions) as Region[]).find((key) =>
    regions[key].includes(city),
  );
}

export function MarketSelect({
  value,
  onSelect,
  exclude = [],
}: {
  value: string;
  onSelect: (city: string) => void;
  exclude?: string[];
}) {
  return (
    <div className="market-picker">
      <MapPin aria-hidden="true" />
      <select
        aria-label={
          exclude.length
            ? "Add another guest city"
            : "Choose a guest city by region"
        }
        value={value}
        onChange={(e) => onSelect(e.target.value)}
      >
        <option value="" disabled>
          {exclude.length ? "Add another city" : "Browse all cities by region"}
        </option>
        {Object.entries(regions).map(([region, cities]) => (
          <optgroup key={region} label={region}>
            {cities.map((city) => (
              <option disabled={exclude.includes(city)} key={city} value={city}>
                {city}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <ChevronDown aria-hidden="true" />
    </div>
  );
}
