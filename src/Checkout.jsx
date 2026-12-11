import axios from 'axios';

function Checkout() {
  const handlePayment = async () => {
    const amount = 500; // user ne jo select kiya

    // 1. Backend se order banao
    const { data: order } = await axios.post('https://vercel-front1-rouge.vercel.app/api/payment/create-order', { amount });

    // 2. Razorpay checkout kholo
    const options = {
      key: "rzp_test_T9L2XvSzK13sez", // Tumhara KEY_ID yahan
      amount: order.amount,
      currency: "INR",
      name: "Meri Shop",
      description: "Test Payment",
      order_id: order.id, // backend se aaya order id
      handler: async function (response) {
        // 3. Payment hone ke baad verify karo          api/payment
        const verify = await axios.post('https://vercel-front1-rouge.vercel.app/api/payment/verify-payment', {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });

        if (verify.data.success) {
          alert("Payment Successful!");
        } else {
          alert("Payment Failed!");
        }
      },
      prefill: {
        name: "Rahul",
        email: "rahul@gmail.com",
        contact: "9999999999"
      },
      theme: { color: "#3399cc" }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return <button onClick={handlePayment}>Pay ₹500</button>;
}

export default Checkout;
