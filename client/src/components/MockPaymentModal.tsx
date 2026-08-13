import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, QrCode, Star, AlertCircle, ArrowRight, X } from 'lucide-react';
import { Booking } from '../types';
import { api } from '../services/api';

interface MockPaymentModalProps {
  booking: Booking;
  isOpen: boolean;
  onClose: () => void;
  onPaymentComplete: () => void;
}

export const MockPaymentModal: React.FC<MockPaymentModalProps> = ({ booking, isOpen, onClose, onPaymentComplete }) => {
  const [step, setStep] = useState<'SUMMARY' | 'QR_PAYMENT' | 'SUCCESS' | 'RATING'>('SUMMARY');
  const [workFeeInput, setWorkFeeInput] = useState<number>(booking.workFee || 800);
  const [materialCostInput, setMaterialCostInput] = useState<number>(booking.materialCost || 300);
  const [rating, setRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('Ramesh was extremely professional, fast arrival and transparent pricing!');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  const visitFee = booking.visitFee || 199;
  const platformFee = booking.platformFee || 19;
  const totalAmount = visitFee + workFeeInput + materialCostInput + platformFee;
  const commissionAmount = Number((visitFee * 0.10).toFixed(1)); // 10% on VISIT FEE ONLY!

  const handleSimulatePayment = async () => {
    setIsSubmitting(true);
    try {
      // Call backend API to process payment & save commission
      await api.post(`/bookings/${booking._id || booking.id}/confirm-work-done`, {
        paymentMethod: 'UPI',
        transactionId: 'TXN-' + Math.floor(10000000 + Math.random() * 90000000)
      });
      setIsSubmitting(false);
      setStep('SUCCESS');
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
      setStep('SUCCESS'); // Fallback for UI demo
    }
  };

  const handleRatingSubmit = async () => {
    setIsSubmitting(true);
    try {
      await api.post('/reviews', {
        bookingId: booking._id || booking.id,
        workerId: typeof booking.worker === 'string' ? booking.worker : booking.worker._id,
        rating,
        comment: reviewComment
      });
    } catch (err) {
      console.error(err);
    }
    setIsSubmitting(false);
    onPaymentComplete();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative overflow-hidden">
        
        {/* Header Close */}
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X size={20} />
        </button>

        {/* STEP 1: SUMMARY */}
        {step === 'SUMMARY' && (
          <div>
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm mb-1">
              <CheckCircle2 size={18} />
              <span>Worker Marked Work Completed</span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-1">Confirm Service & Payment</h3>
            <p className="text-slate-500 text-xs mb-4">Review final fare breakdown before proceeding to Scan & Pay.</p>

            {/* Price Table Breakdown */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-700">
                <span>Worker Visit Fee</span>
                <span className="font-semibold">₹{visitFee}</span>
              </div>

              <div className="flex justify-between items-center text-slate-700">
                <span>Labour / Work Charge</span>
                <div className="flex items-center gap-1">
                  <span>₹</span>
                  <input 
                    type="number" 
                    value={workFeeInput}
                    onChange={(e) => setWorkFeeInput(Number(e.target.value))}
                    className="w-20 px-2 py-1 border border-slate-300 rounded text-right font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-between items-center text-slate-700">
                <span>Spare Parts & Materials</span>
                <div className="flex items-center gap-1">
                  <span>₹</span>
                  <input 
                    type="number" 
                    value={materialCostInput}
                    onChange={(e) => setMaterialCostInput(Number(e.target.value))}
                    className="w-20 px-2 py-1 border border-slate-300 rounded text-right font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-between text-slate-700">
                <span>KaamSetu Platform Fee</span>
                <span className="font-semibold">₹{platformFee}</span>
              </div>

              <div className="border-t border-slate-300 pt-2 flex justify-between text-base font-extrabold text-slate-900">
                <span>Total Payable Amount</span>
                <span className="text-orange-600">₹{totalAmount}</span>
              </div>
            </div>

            {/* Strict Commission Explanation Badge */}
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-xl mb-5 flex items-start gap-2">
              <ShieldCheck size={18} className="shrink-0 text-emerald-600 mt-0.5" />
              <div>
                <strong>Strict Fair Pricing Guarantee:</strong> KaamSetu 10% platform commission is charged <em>ONLY on the ₹{visitFee} Visit Fee (₹{commissionAmount})</em>. 
                100% of your ₹{workFeeInput} Labour & ₹{materialCostInput} Material charges go directly to the worker!
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setStep('QR_PAYMENT')} 
                className="btn btn-accent btn-lg w-full font-extrabold flex items-center justify-center gap-2"
              >
                <span>Work Done - Proceed to Scan & Pay</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SCAN & PAY QR */}
        {step === 'QR_PAYMENT' && (
          <div className="text-center">
            <span className="badge badge-orange mb-2">SCAN & PAY DEMO UPI</span>
            <h3 className="text-xl font-bold text-slate-900 mb-1">Pay ₹{totalAmount} via GPay / PhonePe / Paytm</h3>
            <p className="text-slate-500 text-xs mb-4">Scan QR code or click Simulate Payment button below.</p>

            <div className="bg-slate-100 p-6 rounded-2xl inline-block mb-4 border border-slate-300 shadow-inner">
              <div className="w-48 h-48 bg-white p-3 rounded-xl shadow border border-slate-200 flex flex-col items-center justify-center mx-auto">
                <QrCode size={130} className="text-slate-800" />
                <span className="text-[10px] font-bold text-blue-800 mt-1">UPI ID: kaamsetu@upi</span>
              </div>
            </div>

            <button 
              onClick={handleSimulatePayment} 
              disabled={isSubmitting}
              className="btn btn-accent btn-lg w-full font-extrabold mb-2"
            >
              {isSubmitting ? 'Processing Payment...' : `Simulate Successful Payment (₹${totalAmount})`}
            </button>
          </div>
        )}

        {/* STEP 3: SUCCESS */}
        {step === 'SUCCESS' && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3 animate-bounce">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-1">Payment Successful!</h3>
            <p className="text-slate-600 text-sm mb-4">Job status marked as <strong>COMPLETED</strong>. Receipt sent to your email.</p>
            
            <button 
              onClick={() => setStep('RATING')}
              className="btn btn-primary btn-lg w-full font-bold"
            >
              Rate & Review Worker
            </button>
          </div>
        )}

        {/* STEP 4: RATING */}
        {step === 'RATING' && (
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-900 mb-1">Rate Your Worker</h3>
            <p className="text-slate-500 text-xs mb-4">Your honest feedback helps build worker reputation on KaamSetu.</p>

            <div className="flex justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-125"
                >
                  <Star 
                    size={32} 
                    fill={star <= rating ? '#F59E0B' : 'none'} 
                    color={star <= rating ? '#F59E0B' : '#CBD5E1'} 
                  />
                </button>
              ))}
            </div>

            <textarea 
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Write a comment about the service..."
              className="w-full p-3 border border-slate-300 rounded-xl text-sm mb-4 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button 
              onClick={handleRatingSubmit}
              disabled={isSubmitting}
              className="btn btn-accent btn-lg w-full font-extrabold"
            >
              {isSubmitting ? 'Submitting Review...' : 'Submit Rating & Finish'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
