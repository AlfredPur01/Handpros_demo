import Header from "../components/Header"
import Stats from "../components/Stats";
import AnalyticsChart from "../components/AnalyticsChart";
import BookingsTable from "../components/BookingsTable";
import GrowthChart from "../components/GrowthChart";
import Earning from "../components/Earning";
import Transactions from "../components/Transactions";

const Dashboard = () => {

  return (
    <>
      <Header />
      <section className="md:mt-10 mt-5">
        <Stats />
        <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-6 mt-10">
          <AnalyticsChart />
          <Transactions />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-6 my-10">
          <BookingsTable />
          <div className="flex md:flex-col gap-6 md:gap-10">
            <GrowthChart />
            <Earning />
          </div>
        </div>
      </section>
    </>
  )
}

export default Dashboard