import axios from "axios";

const PAYPAL_API_BASE = "https://api-m.paypal.com";
const CLIENT_ID = process.env.VITE_PAYPAL_CLIENT_ID || "";
const SECRET = process.env.PAYPAL_SECRET || "";

interface PayPalOrder {
  intent: string;
  purchase_units: Array<{
    amount: {
      currency_code: string;
      value: string;
    };
  }>;
  payment_source: {
    paypal: {
      experience_context: {
        return_url: string;
        cancel_url: string;
      };
    };
  };
}

interface PayPalApproveOrder {
  id: string;
  status: string;
  payer: {
    email_address: string;
  };
  purchase_units: Array<{
    amount: {
      value: string;
    };
  }>;
}

// Get PayPal access token
export async function getPayPalAccessToken(): Promise<string> {
  try {
    const auth = Buffer.from(`${CLIENT_ID}:${SECRET}`).toString("base64");
    const response = await axios.post(
      `${PAYPAL_API_BASE}/v1/oauth2/token`,
      "grant_type=client_credentials",
      {
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    return response.data.access_token;
  } catch (error) {
    console.error("PayPal token error:", error);
    throw new Error("Failed to get PayPal access token");
  }
}

// Create PayPal order
export async function createPayPalOrder(
  amount: number,
  orderId: string,
  returnUrl: string,
  cancelUrl: string
): Promise<string> {
  try {
    const accessToken = await getPayPalAccessToken();

    const payload: PayPalOrder = {
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "MAD",
            value: amount.toFixed(2),
          },
        },
      ],
      payment_source: {
        paypal: {
          experience_context: {
            return_url: `${returnUrl}?orderId=${orderId}`,
            cancel_url: `${cancelUrl}?orderId=${orderId}`,
          },
        },
      },
    };

    const response = await axios.post(`${PAYPAL_API_BASE}/v2/checkout/orders`, payload, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    return response.data.id;
  } catch (error) {
    console.error("PayPal create order error:", error);
    throw new Error("Failed to create PayPal order");
  }
}

// Capture PayPal order
export async function capturePayPalOrder(
  paypalOrderId: string
): Promise<PayPalApproveOrder> {
  try {
    const accessToken = await getPayPalAccessToken();

    const response = await axios.post(
      `${PAYPAL_API_BASE}/v2/checkout/orders/${paypalOrderId}/capture`,
      {},
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (
      response.data.status === "COMPLETED" ||
      response.data.status === "APPROVED"
    ) {
      return response.data;
    } else {
      throw new Error(`PayPal order status: ${response.data.status}`);
    }
  } catch (error) {
    console.error("PayPal capture error:", error);
    throw new Error("Failed to capture PayPal order");
  }
}

// Verify PayPal payment
export async function verifyPayPalPayment(paypalOrderId: string): Promise<boolean> {
  try {
    const accessToken = await getPayPalAccessToken();

    const response = await axios.get(
      `${PAYPAL_API_BASE}/v2/checkout/orders/${paypalOrderId}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.status === "COMPLETED" || response.data.status === "APPROVED";
  } catch (error) {
    console.error("PayPal verify error:", error);
    return false;
  }
}
