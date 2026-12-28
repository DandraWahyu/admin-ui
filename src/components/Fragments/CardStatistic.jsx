import React from "react";
import Card from "../Elements/Card";

function CardStatistic(props) {
  const { data } = props;
  const maxAmount = Math.max(
    ...data.map((item) => Math.max(item.amountThisWeek, item.amountLastWeek)),
  );

  return (
    <>
      <Card
        title="Statistics"
        desc={
          <>
            <div className="flex justify-end gap-6 mb-6">
              <div className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-primary mr-2" />
                <span className="text-sm text-gray-02">This week</span>
              </div>
              <div className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-gray-05 mr-2" />
                <span className="text-sm text-gray-02">Last week</span>
              </div>
            </div>
            <div className="flex items-end justify-between gap-4 h-40">
              {data.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col items-center flex-1"
                >
                  <div className="flex items-end gap-1 h-32">
                    <div
                      className="w-3 bg-primary rounded-t"
                      style={{
                        height: `${(item.amountThisWeek / maxAmount) * 100}%`,
                      }}
                    />
                    <div
                      className="w-3 bg-gray-05 rounded-t"
                      style={{
                        height: `${(item.amountLastWeek / maxAmount) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-02 mt-2">{item.date}</span>
                </div>
              ))}
            </div>
          </>
        }
      />
    </>
  );
}

export default CardStatistic;
