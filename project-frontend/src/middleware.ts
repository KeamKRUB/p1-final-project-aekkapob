import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { updateVisitoryCount, updateHouseView } from "@/app/admin/dashboard/stats/event-logger";

export default async function name(request: NextRequest) {
  console.log('middleware');
  updateVisitoryCount();
  
  if (request.nextUrl.pathname.startsWith('/user/house-viewing/')) {
    updateHouseView();
  }
  
  return NextResponse.next();
}
//default config