
import React from 'react';

interface CurrencyInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  id: string;
  placeholder?: string;
  disabled?: boolean;
}

const CurrencyInput: React.FC<CurrencyInputProps> = ({ label, value, onChange, id, placeholder, disabled }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <span className="text-slate-500 sm:text-sm">R$</span>
      </div>
      <input
        type="text"
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder || '0,00'}
        disabled={disabled}
        className="block w-full rounded-lg border-slate-300 py-2 pl-10 pr-4 text-right shadow-sm focus:border-blue-800 focus:ring-blue-800 sm:text-sm disabled:bg-slate-50 disabled:cursor-not-allowed"
        inputMode="decimal"
      />
    </div>
  </div>
);

export default CurrencyInput;
