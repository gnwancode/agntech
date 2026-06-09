declare module "midtrans-client" {
  interface SnapConfig {
    isProduction: boolean;
    serverKey: string;
    clientKey: string;
  }

  interface TransactionDetails {
    order_id: string;
    gross_amount: number;
  }

  interface SnapParameter {
    transaction_details: TransactionDetails;
    customer_details?: {
      first_name: string;
      email?: string;
    };
    item_details?: Array<{
      id: string;
      price: number;
      quantity: number;
      name: string;
    }>;
  }

  interface SnapTransaction {
    token: string;
    redirect_url: string;
  }

  interface TransactionStatus {
    order_id: string;
    transaction_status: string;
    fraud_status: string;
    payment_type: string;
    gross_amount: string;
  }

  class Snap {
    constructor(config: SnapConfig);
    createTransaction(parameter: SnapParameter): Promise<SnapTransaction>;
    createTransactionToken(parameter: SnapParameter): Promise<string>;
    createTransactionRedirectUrl(parameter: SnapParameter): Promise<string>;
    transaction: {
      status(orderId: string): Promise<TransactionStatus>;
      notification(payload: Record<string, unknown>): Promise<TransactionStatus>;
    };
  }

  const midtransClient: {
    Snap: typeof Snap;
  };

  export default midtransClient;
}
