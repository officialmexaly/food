import React, { useState } from 'react';
import { CreditCard, Lock, Calendar, CheckCircle } from 'lucide-react';
export function PaymentForm({
  onSubmit,
  isLoading
}: {
  onSubmit: () => void;
  isLoading: boolean;
}) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };
  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };
  return <div className="bg-white p-6 rounded-2xl border border-secondary-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-secondary-900 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-primary-500" />
          Card Details
        </h3>
        <div className="flex gap-2">
          <div className="w-8 h-5 bg-secondary-100 rounded" />
          <div className="w-8 h-5 bg-secondary-100 rounded" />
          <div className="w-8 h-5 bg-secondary-100 rounded" />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5">
            Card Number
          </label>
          <div className="relative">
            <input type="text" value={cardNumber} onChange={e => setCardNumber(formatCardNumber(e.target.value))} placeholder="0000 0000 0000 0000" maxLength={19} className="w-full pl-10 pr-4 py-3 rounded-xl border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none font-mono text-sm" />
            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5">
              Expiry Date
            </label>
            <div className="relative">
              <input type="text" value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} placeholder="MM/YY" maxLength={5} className="w-full pl-10 pr-4 py-3 rounded-xl border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none font-mono text-sm" />
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5">
              CVC
            </label>
            <div className="relative">
              <input type="text" value={cvc} onChange={e => setCvc(e.target.value.replace(/[^0-9]/g, ''))} placeholder="123" maxLength={3} className="w-full pl-10 pr-4 py-3 rounded-xl border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none font-mono text-sm" />
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-secondary-500 uppercase tracking-wider mb-1.5">
            Cardholder Name
          </label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none text-sm" />
        </div>

        <div className="flex items-center gap-2 text-xs text-secondary-500 mt-2">
          <Lock className="w-3 h-3" />
          <span>Payments are secure and encrypted</span>
        </div>

        <button onClick={onSubmit} disabled={isLoading || !cardNumber || !expiry || !cvc || !name} className="w-full py-4 bg-primary-500 text-white rounded-xl font-bold text-lg hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-6">
          {isLoading ? <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" /> : <>
              <CheckCircle className="w-5 h-5" />
              Pay Now
            </>}
        </button>
      </div>
    </div>;
}