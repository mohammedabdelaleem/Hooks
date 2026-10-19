import React, { useMemo, useState } from "react";

export default function MyUseMemo() {
  const [count, setCount] = useState(0);
const [number, setNumber] = useState(0);


  const handleCount = () => {
    setCount(prev=>prev + 1);
  };

const handleNumber = () => {
    setNumber(prev=>prev + 1);
  };


  const momoizedValue = useMemo(() => {

console.log("Calculating sum...");

    let sum: number = 0;
    for (let i = 0; i < 1000000000; i++) {
      sum += i;
    }

    for (let i = 0; i < 1000000000; i++) {
      sum += i;
    }
console.log("finished calculation....")

    return sum + number;
  }
  , [number]);


console.log("Memoizatoin")

  return(
    <>
    <div>MyUseMemo</div>
    <div>Count: {count}</div>
    <button onClick={handleCount}>Increment Count</button>

    <button onClick={handleNumber}>Increment Number</button>
    <div>Sum: {momoizedValue}</div>
    </>

  ) ;
}
