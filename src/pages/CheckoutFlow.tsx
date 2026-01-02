import React, { useState } from 'react';
import { ArrowLeft, MapPin, CreditCard, CheckCircle } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { PaymentForm } from '../components/PaymentForm';
export function CheckoutFlow({
  onBack,
  onSuccess
}: {
  onBack: () => void;
  onSuccess: () => void;
}) {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const {
    cartTotal
  } = useCart();
  const deliveryFee = 2.99;
  const serviceFee = cartTotal * 0.1;
  const total = cartTotal + deliveryFee + serviceFee;
  const handlePayment = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onSuccess();
    }, 2000);
  };
  return <div className="min-h-screen bg-secondary-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="p-2 hover:bg-white rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6 text-secondary-900" />
          </button>
          <h1 className="text-2xl font-black text-secondary-900">Checkout</h1>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-8 px-4">
          {[{
          id: 1,
          label: 'Details',
          icon: MapPin
        }, {
          id: 2,
          label: 'Payment',
          icon: CreditCard
        }, {
          id: 3,
          label: 'Confirm',
          icon: CheckCircle
        }].map((s, i) => <div key={s.id} className="flex flex-col items-center gap-2 relative z-10">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${step >= s.id ? 'bg-primary-500 text-white' : 'bg-white text-secondary-300'}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold ${step >= s.id ? 'text-secondary-900' : 'text-secondary-300'}`}>
                {s.label}
              </span>
            </div>)}
          {/* Progress Line */}
          <div className="absolute left-0 right-0 top-12 h-0.5 bg-secondary-200 -z-0 max-w-2xl mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="md:col-span-2 space-y-6">
            {step === 1 && <div className="bg-white p-6 rounded-2xl shadow-sm border border-secondary-100">
                <h2 className="text-xl font-bold text-secondary-900 mb-6">
                  Delivery Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-secondary-700 mb-2">
                      Delivery Address
                    </label>
                    <input type="text" placeholder="Enter your street address" className="w-full p-4 rounded-xl border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-secondary-700 mb-2">
                      Apartment / Suite (Optional)
                    </label>
                    <input type="text" placeholder="Apt 4B" className="w-full p-4 rounded-xl border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-secondary-700 mb-2">
                      Delivery Instructions
                    </label>
                    <textarea placeholder="Gate code, leave at door, etc." className="w-full p-4 rounded-xl border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none h-24 resize-none" />
                  </div>
                  <button onClick={() => setStep(2)} className="w-full py-4 bg-primary-500 text-white rounded-xl font-bold text-lg hover:bg-primary-600 transition-colors mt-4">
                    Continue to Payment
                  </button>
                </div>
              </div>}

            {step === 2 && <PaymentForm onSubmit={handlePayment} isLoading={isLoading} />}
          </div>

          {/* Order Summary */}
          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-secondary-100 sticky top-24">
              <h3 className="font-bold text-secondary-900 mb-4">
                Order Summary
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-secondary-600">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-secondary-600">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-secondary-600">
                  <span>Service Fee</span>
                  <span>${serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-black text-secondary-900 pt-3 border-t border-secondary-100">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="bg-secondary-50 p-3 rounded-lg text-xs text-secondary-500 leading-relaxed">
                By placing your order, you agree to our Terms of Service and
                Privacy Policy.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}