import React, { useState } from 'react';

const Checkout = () => {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      {/* Steps */}
      <div className="flex mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex-1">
            <div className={`flex items-center ${i < 4 ? 'mb-8' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                i <= step ? 'bg-green-600 text-white' : 'bg-gray-300'
              }`}>
                {i}
              </div>
              {i < 4 && <div className={`flex-1 h-1 ${i < step ? 'bg-green-600' : 'bg-gray-300'}`}></div>}
            </div>
            <p className="text-sm text-center">{['Delivery', 'Payment', 'Review', 'Confirm'][i-1]}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8">
        {/* Step 1: Delivery */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Delivery Information</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Street Address" className="w-full px-4 py-2 border rounded-lg" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="City" className="px-4 py-2 border rounded-lg" />
                <input type="text" placeholder="State" className="px-4 py-2 border rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="ZIP Code" className="px-4 py-2 border rounded-lg" />
                <select className="px-4 py-2 border rounded-lg">
                  <option>Select Pickup Time</option>
                  <option>Today 2:00 PM - 4:00 PM</option>
                  <option>Today 4:00 PM - 6:00 PM</option>
                  <option>Tomorrow 10:00 AM - 12:00 PM</option>
                </select>
              </div>
              <textarea placeholder="Special instructions (optional)" className="w-full px-4 py-2 border rounded-lg" rows="4"></textarea>
            </div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
            <div className="space-y-4">
              {['credit_card', 'stripe', 'paypal', 'apple_pay', 'google_pay'].map((method) => (
                <label key={method} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="payment" value={method} checked={paymentMethod === method} onChange={(e) => setPaymentMethod(e.target.value)} />
                  <span className="ml-3 capitalize">{method.replace('_', ' ')}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Order Review</h2>
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h3 className="font-bold mb-4">Order Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>$25.97</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax:</span>
                  <span>$2.08</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery:</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span className="text-green-600">$28.05</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <div className="text-center">
            <div className="text-6xl mb-4">✓</div>
            <h2 className="text-3xl font-bold mb-2 text-green-600">Order Confirmed!</h2>
            <p className="text-gray-600 mb-6">Your order #12345 has been placed successfully.</p>
            <p className="text-gray-600">You will receive updates via email.</p>
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            disabled={step === 1}
          >
            Previous
          </button>
          <button
            onClick={() => setStep(Math.min(4, step + 1))}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            {step === 4 ? 'Done' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
