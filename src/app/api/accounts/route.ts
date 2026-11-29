import { NextResponse } from "next/server";
import { getAccounts } from "@/app/accounts/server/get_accounts"; 
export async function GET(){
    const accounts =await getAccounts();
    return NextResponse.json(accounts);
}