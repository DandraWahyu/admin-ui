import React from "react";
import Card from "../Elements/Card";

function CardBalance(props) {
  const { data } = props;
  const totalBalance = data.reduce((total, item) => total + item.balance, 0);

  return (
    <>
      <Card
        title="Total Balance"
        desc={
          <>
            <div className="text-3xl font-bold">
              ${totalBalance.toLocaleString()}
            </div>
            <div className="mt-4">
              {data.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center py-3 border-b border-gray-05 last:border-b-0"
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-special-bg text-gray-02 flex place-content-center items-center">
                      {item.logo}
                    </div>
                    <div className="ms-3">
                      <div className="font-bold">{item.bankName}</div>
                      <div className="text-xs text-gray-02">
                        {item.accountType}
                      </div>
                    </div>
                  </div>
                  <div className="font-bold">
                    ${item.balance.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </>
        }
      />
    </>
  );
}

export default CardBalance;
