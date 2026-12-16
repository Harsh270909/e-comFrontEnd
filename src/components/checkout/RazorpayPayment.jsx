import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaLock,
  FaShieldAlt,
  FaCreditCard,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

import api from "../../api/api";
import { clearCart, clearCheckoutAddress } from "../../store/actions";
import {
  getErrorMessage,
  payWithRazorpay,
} from "../../utils/rozarpay";
import { formatPrice } from "../../utils/formatPrice";

export const RazorpayPayment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { cart, totalPrice } = useSelector((state) => state.carts);
  const { selectedUserCheckOutAddress } = useSelector(
    (state) => state.auth
  );
  const user = useSelector((state) => state.auth?.user);

  const amount = Number(totalPrice || 0);

  const handlePay = async () => {
    if (loading) return;

    if (!selectedUserCheckOutAddress?.addressId) {
      toast.error("First select address");
      return;
    }

    if (!cart || cart.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    setLoading(true);

    try {
      await api.post(
        "/cart/create",
        cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        }))
      );
    } catch (err) {
      setLoading(false);
      toast.error(getErrorMessage(err, "Cart can't be synced"));
      return;
    }

    try {
      payWithRazorpay({
        addressId: selectedUserCheckOutAddress.addressId,
        user,

        onSuccess: (order) => {
          setLoading(false);
          dispatch(clearCart());
          dispatch(clearCheckoutAddress());
          toast.success("Order placed successfully!");
          navigate("/order-success", { state: order });
        },

        onError: (msg) => {
          setLoading(false);
          toast.error(msg, { duration: 8000 });
        },
      });
    } catch (err) {
      setLoading(false);
      toast.error(getErrorMessage(err, "Unable to start payment"));
    }
  };

  return (
    <div className="w-full px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">

        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-blue-700 px-6 py-9 sm:px-10">
          <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 right-36 h-40 w-40 rounded-full bg-blue-400/20 blur-2xl" />

          <div className="relative flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
              <FaCreditCard size={26} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                E-Market Checkout
              </p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Complete Your Payment
              </h2>
              <p className="mt-2 text-sm text-blue-100">
                Just one more step to complete your order.
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-5">

          {/* Payment Information */}
          <div className="md:col-span-3">
            <h3 className="text-xl font-bold text-slate-800">
              Payment Method
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              A simple and secure way to pay for your order.
            </p>

            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                  <FaShieldAlt size={24} />
                </div>

                <div className="flex-1">
                  <h4 className="font-bold text-slate-800">
                    Razorpay Secure Checkout
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Complete your payment using the Razorpay
                    checkout window. Available payment options
                    depend on your checkout configuration.
                  </p>
                </div>

                <FaCheckCircle
                  className="mt-1 shrink-0 text-green-600"
                  size={20}
                />
              </div>

              <div className="mt-6 space-y-4 border-t border-blue-100 pt-5">
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <FaLock className="text-blue-600" />
                  Secure payment processing
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <FaShieldAlt className="text-blue-600" />
                  Protected transaction
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <FaCheckCircle className="text-green-600" />
                  Easy checkout experience
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl bg-slate-50 p-4">
              <FaLock className="mt-1 shrink-0 text-slate-500" />
              <p className="text-xs leading-5 text-slate-500">
                For your security, never share your card PIN or
                banking password with anyone.
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 md:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">
                Order Summary
              </h3>
              <FaCreditCard className="text-xl text-blue-600" />
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Review your order before payment.
            </p>

            <div className="my-6 flex items-center justify-between border-b border-dashed border-slate-300 pb-5">
              <span className="text-sm text-slate-600">
                Items in cart
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-slate-800 shadow-sm">
                {cart?.length || 0}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm text-slate-600">
                Total Amount
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                {formatPrice(amount)}
              </span>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Final payable amount
            </p>

            <button
              onClick={handlePay}
              disabled={loading || !cart?.length}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Processing...
                </>
              ) : (
                <>
                  Pay {formatPrice(amount)}
                  <FaArrowRight />
                </>
              )}
            </button>

            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
              <FaLock size={11} />
              Secure checkout with Razorpay
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};