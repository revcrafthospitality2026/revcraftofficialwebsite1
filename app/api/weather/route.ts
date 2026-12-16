import { NextRequest, NextResponse } from "next/server";
import { describeWeatherCode } from "@/lib/weather";
const places = {
  coorg: { name:"Coorg", town:"Madikeri", lat:12.4244, lon:75.7382 },
  wayanad: { name:"Wayanad", town:"Kalpetta", lat:11.6087, lon:76.0834 },
  ooty: { name:"Ooty", town:"Ooty", lat:11.4102, lon:76.695 },
};
export async function GET(request:NextRequest) {
 const key=(request.nextUrl.searchParams.get("place") ?? "wayanad").toLowerCase();
 if(!Object.hasOwn(places,key)) return NextResponse.json({error:"Unknown destination"},{status:400});
 const place=places[key as keyof typeof places];
 const url=new URL("https://api.open-meteo.com/v1/forecast");
 url.searchParams.set("latitude",String(place.lat));
 url.searchParams.set("longitude",String(place.lon));
 url.searchParams.set("current","temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day");
 url.searchParams.set("timezone","Asia/Kolkata");
 url.searchParams.set("forecast_days","1");
 try {
  const response=await fetch(url,{next:{revalidate:600},signal:AbortSignal.timeout(12000)});
  if(!response.ok) throw new Error("Weather service unavailable");
  const data=await response.json();
  const c=data.current;
  if(!c || !Number.isFinite(c.temperature_2m) || !Number.isFinite(c.relative_humidity_2m) || !Number.isFinite(c.wind_speed_10m) || !c.time) throw new Error("Current conditions unavailable");
  const code=Number(c.weather_code);
  const label=describeWeatherCode(code).condition;
  return NextResponse.json({temperature:Math.round(c.temperature_2m),humidity:Math.round(c.relative_humidity_2m),wind:Math.round(c.wind_speed_10m),code,label,location:place.name,town:place.town,time:c.time,night:c.is_day===0},{headers:{"Cache-Control":"public, max-age=60, s-maxage=300"}});
 } catch(error) {
  console.warn("Weather request failed",key,error instanceof Error?error.message:"No data");
  return NextResponse.json({error:"Weather unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});
 }
}