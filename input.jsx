import React from 'react'

function Input({
  label,
  amount,
  OnAmountChange,
  currencyOptions = [],
  OnCurrencyChange,
  SelectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = ""
}) {
  return (
    <div
      className={`bg-white/90 backdrop-blur-sm border border-gray-200
      rounded-2xl p-5 flex shadow-lg hover:shadow-xl
      transition-all duration-300 ${className}`}
    >
      <div className='w-1/2'>
        <label className="text-gray-500 text-xs font-semibold uppercase tracking-wide mb-2 inline-block">
          {label}
        </label>

        <input
          className="w-full bg-transparent text-2xl font-semibold
          outline-none py-2 text-gray-800"
          type="number"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            OnAmountChange && OnAmountChange(Number(e.target.value))
          }
        />
      </div>

      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className='text-gray-500 text-xs font-semibold uppercase tracking-wide mb-2 w-full'>
          Currency Type
        </p>

        <select
          className='rounded-xl px-3 py-2 bg-gray-100
          hover:bg-gray-200 cursor-pointer outline-none
          font-medium transition-all duration-200'
          value={SelectCurrency}
          onChange={(e) =>
            OnCurrencyChange && OnCurrencyChange(e.target.value)
          }
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => (
            <option
              key={currency}
              value={currency}
            >
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default Input
