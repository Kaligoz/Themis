import IncomeDataCards from "./components/IncomeDataCards";
import { DashboardLayout } from "./components/DashboardLayout";
import { getDashboardData } from "@/app/lib/data";
import DualTableDashboard from "./components/DualTableDashboard";
import DualChartDashboard from "./components/DualChartDashboard";
import { getExchangeRates } from "@/app/lib/currency";
import { cookies } from "next/headers";

export default async function Home() {

  const data = await getDashboardData()

  const cookieStore = await cookies()
  console.log("Cookies found on server:", cookieStore.getAll())

  if (!data) {
    return <div className="flex justify-center items-center text-2xl font-bold">Please log in to view your dashboard.</div>
  }

  const rates = await getExchangeRates("USD");

  return (
    <main className="bg-[rgd(var(--background))]" id="main-dashboard-data">
      <DashboardLayout>
        <div className="flex flex-col md:flex-row w-full gap-4">
          <div className="flex-1 min-w-0">
            <IncomeDataCards data={data} baseCurrency={data.userBaseCurrency} rates={rates}/>
            <div className="mx-4 md:mx-0 xl:mx-4">
              <DualChartDashboard data={data} baseCurrency={data.userBaseCurrency} rates={rates}/>
            </div>
          </div>
          <div className="w-full max-w-2xl mx-auto md:px-0 px-4">
            <DualTableDashboard data={data} baseCurrency={data.userBaseCurrency} rates={rates}/>
          </div>
        </div>
      </DashboardLayout>
    </main>
  )
};