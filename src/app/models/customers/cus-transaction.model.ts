interface CusTransactionModel {
  id: number;
  trxId: string;
  trxDate: string;
  trxStatus: string;
  description: string;
  customerId: number;
  trxDetails: CustomTransactionDetailModel;
  orderId: string;
}

interface CustomTransactionDetailModel {
  id: number;
  accountNumber: string;
  amount: string;
  currency: string;

}
