import api from "../api/api";

export function getErrorMessage(err, fallback) {
  if (err?.response?.status === 401) {
    return "Login expire ho gaya. Dobara login karo.";
  }
  return err?.response?.data?.message || fallback;
}

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function payWithRazorpay({ addressId, user, onSuccess, onError }) {
  const loaded = await loadRazorpayScript();
  if (!loaded) return onError("Razorpay load nahi hua. Internet check karo.");

  // Backend se Razorpay order (amount backend cart se nikalta hai)
  let order;
  try {
    const res = await api.post("/order/razorpay/create");
    order = res.data; // { razorpayOrderId, amount, currency, keyId }
  } catch (err) {
    return onError(getErrorMessage(err, "Order create nahi ho paya"));
  }

  let finished = false;

  const options = {
    key: order.keyId,
    amount: order.amount,
    currency: order.currency,
    name: "E-Market",
    description: "Order payment",
    order_id: order.razorpayOrderId,
    prefill: { name: user?.username },
    theme: { color: "#1F3A5F" },

    // Payment success: backend verify + order place
    handler: async function (response) {
      finished = true;
      try {
        const res = await api.post("/order/users/payments/razorpay", {
          addressId,
          razorpayOrderId: response.razorpay_order_id,
          razorpayPaymentId: response.razorpay_payment_id,
          razorpaySignature: response.razorpay_signature,
        });
        onSuccess(res.data); // OrderDTO
      } catch (err) {
        onError(
          getErrorMessage(err, "Order confirm nahi hua") +
            " | Payment ID: " +
            response.razorpay_payment_id
        );
      }
    },

    modal: {
      ondismiss: function () {
        if (!finished) onError("Payment cancel ho gaya");
      },
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.on("payment.failed", function (resp) {
    onError(resp.error.description);
  });
  rzp.open();
}