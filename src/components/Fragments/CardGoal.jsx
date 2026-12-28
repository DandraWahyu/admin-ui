import React from "react";
import Card from "../Elements/Card";

function CardGoal(props) {
  const { data } = props;
  const percentage = Math.round((data.presentAmount / data.targetAmount) * 100);

  return (
    <>
      <Card
        title="Goals"
        desc={
          <>
            <div className="text-3xl font-bold">
              ${data.presentAmount.toLocaleString()}
            </div>
            <div className="text-sm text-gray-02">
              of ${data.targetAmount.toLocaleString()}
            </div>
            <div className="mt-4 w-full bg-gray-05 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="flex justify-between mt-4 text-sm text-gray-02">
              <span>{percentage}% achieved</span>
              <span>
                {data.month}/{data.year}
              </span>
            </div>
          </>
        }
      />
    </>
  );
}

export default CardGoal;
