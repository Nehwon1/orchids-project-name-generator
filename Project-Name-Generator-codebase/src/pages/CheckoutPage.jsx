import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FiCheck, FiCreditCard, FiSmartphone, FiShield, FiArrowLeft, FiDownload } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Visa / Mastercard', icon: <FiCreditCard size={20} /> },
  { id: 'mobile', label: 'Mobile Money', icon: <FiSmartphone size={20} /> },
  { id: 'paystack', label: 'Paystack', icon: <span className="text-sm font-bold">P</span> },
];

const steps = ['Your Details', 'Payment', 'Confirmation'];

export default function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const booking = location.state;

  const [step, setStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: '',
    specialRequests: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: '',
    cardName: '',
    mobileNumber: '',
    mobileProvider: 'mtn',
  });

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 bg-gray-50">
        <div className="text-center">
          <h2 className="text-xl font-bold text-dark mb-3">No booking details found</h2>
          <Link to="/hotels" className="btn-primary">Browse Hotels</Link>
        </div>
      </div>
    );
  }

  const confirmationCode = `JCH${Date.now().toString().slice(-8).toUpperCase()}`;
  const taxes = Math.round(booking.total * 0.12);
  const serviceFee = 25;
  const grandTotal = booking.total + taxes + serviceFee;

  const handleField = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleDetailsSubmit = (e) => {
    e.preventDefault();
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false);
    setConfirmed(true);
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmed || step === 2) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-2xl mx-auto px-4 py-16">
          <div className="bg-white rounded-3xl shadow-luxury p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-fade-in">
              <FiCheck size={40} className="text-green-500" />
            </div>
            <h1 className="font-display text-3xl font-bold text-dark mb-2">Booking Confirmed!</h1>
            <p className="text-gray-500 mb-6">Your reservation has been successfully processed. A confirmation email has been sent to <strong>{form.email}</strong>.</p>

            <div className="bg-gray-50 rounded-2xl p-5 mb-6 text-left space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <span className="text-gray-500 text-sm">Confirmation Code</span>
                <span className="font-mono font-bold text-wine text-lg">{confirmationCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Hotel</span>
                <span className="font-semibold text-dark text-sm text-right max-w-48">{booking.hotel.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Room</span>
                <span className="font-semibold text-dark text-sm">{booking.room.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Check-in</span>
                <span className="font-semibold text-dark text-sm">{new Date(booking.checkIn).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Check-out</span>
                <span className="font-semibold text-dark text-sm">{new Date(booking.checkOut).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 text-sm">Guests</span>
                <span className="font-semibold text-dark text-sm">{booking.guests}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-gray-200">
                <span className="font-semibold text-dark">Total Paid</span>
                <span className="font-bold text-wine text-lg">${grandTotal}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="btn-secondary flex items-center justify-center gap-2">
                <FiDownload size={16} /> Download Receipt
              </button>
              <Link to="/hotels" className="btn-primary flex items-center justify-center gap-2">
                Browse More Hotels
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Link to={`/hotel/${booking.hotel.id}`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-wine mb-6">
          <FiArrowLeft size={14} /> Back to {booking.hotel.name}
        </Link>

        {/* Steps */}
        <div className="flex items-center justify-center gap-0 mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                i === step ? 'bg-wine text-white' :
                i < step ? 'bg-green-100 text-green-700' :
                'bg-gray-100 text-gray-400'
              }`}>
                {i < step ? <FiCheck size={14} /> : <span className="w-4 h-4 text-center text-xs">{i + 1}</span>}
                <span className="hidden sm:block">{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-8 h-0.5 mx-1 ${i < step ? 'bg-green-300' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 0 && (
              <form onSubmit={handleDetailsSubmit} className="bg-white rounded-2xl shadow-card p-6 space-y-5">
                <h2 className="font-display text-xl font-bold text-dark">Guest Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">First Name *</label>
                    <input required name="firstName" value={form.firstName} onChange={handleField} className="input-field" placeholder="John" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Last Name *</label>
                    <input required name="lastName" value={form.lastName} onChange={handleField} className="input-field" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Email Address *</label>
                  <input required type="email" name="email" value={form.email} onChange={handleField} className="input-field" placeholder="john@email.com" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone Number *</label>
                  <input required type="tel" name="phone" value={form.phone} onChange={handleField} className="input-field" placeholder="+233 20 000 0000" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Special Requests (Optional)</label>
                  <textarea name="specialRequests" value={form.specialRequests} onChange={handleField} rows={3} className="input-field resize-none" placeholder="Early check-in, dietary requirements, room preferences..." />
                </div>
                <button type="submit" className="btn-primary w-full">Continue to Payment</button>
              </form>
            )}

            {step === 1 && (
              <form onSubmit={handlePaymentSubmit} className="bg-white rounded-2xl shadow-card p-6 space-y-5">
                <h2 className="font-display text-xl font-bold text-dark">Payment Details</h2>

                {/* Payment method selector */}
                <div className="grid grid-cols-3 gap-3">
                  {PAYMENT_METHODS.map(m => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                        paymentMethod === m.id ? 'border-wine bg-wine/5' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${paymentMethod === m.id ? 'bg-wine text-white' : 'bg-gray-100 text-gray-600'}`}>
                        {m.icon}
                      </div>
                      <span className="text-xs font-medium text-center text-gray-700">{m.label}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1.5">Card Number *</label>
                      <input required name="cardNumber" value={form.cardNumber} onChange={handleField} className="input-field font-mono" placeholder="1234 5678 9012 3456" maxLength={19} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1.5">Expiry Date *</label>
                        <input required name="cardExpiry" value={form.cardExpiry} onChange={handleField} className="input-field font-mono" placeholder="MM/YY" maxLength={5} />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1.5">CVV *</label>
                        <input required name="cardCVV" value={form.cardCVV} onChange={handleField} className="input-field font-mono" placeholder="123" maxLength={4} />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1.5">Cardholder Name *</label>
                      <input required name="cardName" value={form.cardName} onChange={handleField} className="input-field" placeholder="As shown on card" />
                    </div>
                  </div>
                )}

                {paymentMethod === 'mobile' && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1.5">Mobile Provider</label>
                      <select name="mobileProvider" value={form.mobileProvider} onChange={handleField} className="input-field">
                        <option value="mtn">MTN Mobile Money</option>
                        <option value="vodafone">Vodafone Cash</option>
                        <option value="airtel">Airtel Money</option>
                        <option value="mpesa">M-Pesa</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1.5">Mobile Number *</label>
                      <input required name="mobileNumber" value={form.mobileNumber} onChange={handleField} className="input-field" placeholder="+233 20 000 0000" />
                    </div>
                    <p className="text-xs text-gray-500 bg-amber-50 p-3 rounded-lg">
                      You will receive a prompt on your phone to authorize the payment of <strong>${grandTotal}</strong>.
                    </p>
                  </div>
                )}

                {paymentMethod === 'paystack' && (
                  <div className="bg-gray-50 rounded-xl p-5 text-center">
                    <p className="text-gray-600 text-sm">You will be redirected to Paystack's secure checkout to complete your payment of <strong>${grandTotal}</strong>.</p>
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-xl">
                  <FiShield size={14} className="text-green-500 shrink-0" />
                  Your payment is secured with 256-bit SSL encryption
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(0)} className="btn-secondary flex-1">
                    Back
                  </button>
                  <button type="submit" disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      `Pay $${grandTotal}`
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Booking Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-card p-5 sticky top-24">
              <h3 className="font-semibold text-dark mb-4">Booking Summary</h3>
              <img src={booking.hotel.image} alt={booking.hotel.name} className="w-full h-36 object-cover rounded-xl mb-4" />
              <h4 className="font-display font-bold text-dark mb-1">{booking.hotel.name}</h4>
              <p className="text-gray-500 text-sm mb-4">{booking.hotel.location}</p>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-500">Room</span>
                  <span className="text-dark font-medium">{booking.room.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Check-in</span>
                  <span className="text-dark font-medium">{booking.checkIn ? new Date(booking.checkIn).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Check-out</span>
                  <span className="text-dark font-medium">{booking.checkOut ? new Date(booking.checkOut).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Duration</span>
                  <span className="text-dark font-medium">{booking.nights} night{booking.nights > 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Guests</span>
                  <span className="text-dark font-medium">{booking.guests}</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">${booking.room.price} × {booking.nights} nights</span>
                  <span>${booking.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Taxes (12%)</span>
                  <span>${taxes}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Service fee</span>
                  <span>${serviceFee}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-100 font-bold text-base">
                  <span className="text-dark">Total</span>
                  <span className="text-wine">${grandTotal}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
