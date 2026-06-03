import { useState } from "react";
import Input from "./input.jsx";
import useCurrencyInfo from "./use_currency_info.js";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  console.log(currencyInfo)
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-800">
      <div className="w-full max-w-md mx-auto border border-gray-600 rounded-lg p-5 bg-white">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
          <Input
            label="From"
            amount={amount}
            currencyOptions={options}
            SelectCurrency={from}
            OnCurrencyChange={(currency) => setFrom(currency)}
            OnAmountChange={(amount) => setAmount(amount)}
          />

          <button
            type="button"
            onClick={swap}
            className="my-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Swap
          </button>

          <Input
            label="To"
            amount={convertedAmount}
            currencyOptions={options}
            SelectCurrency={to}
            OnCurrencyChange={(currency) => setTo(currency)}
            amountDisable
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg mt-4"
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
