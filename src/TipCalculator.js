import { useState } from "react";
import { BillInput } from "./BillInput";
import { Reset } from "./Reset";
import { ServiceInput } from "./ServiceInput";
import { Total } from "./Total";

export function TipCalculator() {
  const [cost, setCost] = useState(0);
  const [tip1, setTip1] = useState(0);
  const [tip2, setTip2] = useState(0);

  function handleChangeCost(cost) {
    setCost(cost);
  }

  function handleChangeTip1(tip) {
    setTip1(tip);
  }

  function handleChangeTip2(tip) {
    setTip2(tip);
  }

  function handleReset() {
    setCost(0);
    setTip1(0);
    setTip2(0);
  }

  return (
    <div>
      <BillInput cost={cost} onCostChange={handleChangeCost} />
      <ServiceInput tip={tip1} onChangeTip={handleChangeTip1}>
        How did you like the service?
      </ServiceInput>
      <ServiceInput tip={tip2} onChangeTip={handleChangeTip2}>
        How did your friend like the service?
      </ServiceInput>
      <Total cost={cost} tip1={tip1} tip2={tip2} />
      <Reset cost={cost} onReset={handleReset} />
    </div>
  );
}
