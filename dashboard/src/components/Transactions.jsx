import { useEffect, useState } from "react";
import { IoMdMore } from "react-icons/io";
import { TfiStatsUp } from "react-icons/tfi";
import { FaWallet, FaRegCreditCard, FaPaypal } from "react-icons/fa";

const iconMap = {
  wallet: FaWallet,
  card: FaRegCreditCard,
  transfer: TfiStatsUp,
  paypal: FaPaypal,
};

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/transactions")
      .then(res => res.json())
      .then(data => {
        console.log("TRANSACTIONS 👉", data);
        setTransactions(data);
      })
      .catch(err => console.error("FETCH ERROR ❌", err));
  }, []);

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center">
        <span className="text-gray-800 font-semibold text-lg">
          Transactions
        </span>
        <IoMdMore />
      </div>

      {/* List */}
      <ul className="mt-5 space-y-6">
        {transactions.map(tx => {
          const Icon = iconMap[tx.type];

          return (
            <li key={tx.id} className="flex items-center justify-between">
              <div className="grid grid-cols-[1fr_2fr] gap-1.5">
                <div className="bg-[#2BBBE6] flex items-center justify-center p-2 rounded-lg">
                  {Icon && <Icon className="text-white" size={25} />}
                </div>
                <div className="flex flex-col text-[10px]">
                  <span>{tx.title}</span>
                  <span className="text-sm">{tx.subtitle}</span>
                </div>
              </div>

              <span
                className={
                  tx.direction === "in"
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {tx.direction === "in" ? "+" : "-"}
                {tx.amount}$
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Transactions;
