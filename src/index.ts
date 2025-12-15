type TaskAInput = {
  dealId: string;
};

type Kind1Payload = {
  factId: string;
  unitPrice: number;
  quantity: number;
};

type Kind2Payload = {
  factId: string;
  rate: number;
};

type TaskAOutputKind1 = {
  kind: 'KIND_1',
  dealId: string;
  payload: Kind1Payload;
};

type TaskAOutputKind2 = {
  kind: 'KIND_2',
  dealId: string,
  payload: Kind2Payload;
};

type TaskAOutput = TaskAOutputKind1 | TaskAOutputKind2;

/**
 * 取引 (Deal) から、紐づく請求根拠 (Fact) を取得する。
 */
export const taskA = async (input: TaskAInput): Promise<TaskAOutput> => {
  switch (input.dealId) {
    case 'deal1':
      return {
        dealId: input.dealId,
        kind: 'KIND_1',
        payload: {
          factId: 'fact1',
          unitPrice: 100,
          quantity: 1,
        } satisfies Kind1Payload,
      };
    case 'deal2':
      return {
        dealId: input.dealId,
        kind: 'KIND_2',
        payload: {
          factId: 'fact2',
          rate: 100,
        } satisfies Kind2Payload,
      };
    default:
      throw new Error(`Invalid dealId: ${input.dealId} not found`);
  }
};

type InvoiceItem = {
  factId: string;
  name: string;
  description?: string;
  unitPrice: number;
  quantity: number;
  subTotal: number;
}

type TaskB1Input = TaskAOutputKind1;

/**
 * kind=1 の商談のための請求項目を作成する。
 */
export const taskB1 = async (input: TaskB1Input): Promise<InvoiceItem[]> => {
  return [
    {
      factId: input.payload.factId,
      name: '商品A',
      description: '商品Aの説明',
      unitPrice: input.payload.unitPrice,
      quantity: input.payload.quantity,
      subTotal: input.payload.unitPrice * input.payload.quantity,
    },
  ];
};

type TaskB2Input = TaskAOutputKind2;

/**
 * kind=2 の商談のための請求項目を作成する。
 */
export const taskB2 = async (input: TaskB2Input): Promise<InvoiceItem[]> => {
  const baseAmount = 10000;
  return [
    {
      factId: input.payload.factId,
      name: '商品B',
      description: `商品Bの説明 (基本料金: ${baseAmount}円, 料率: ${input.payload.rate * 100}%)`,
      unitPrice: baseAmount * input.payload.rate,
      quantity: 1,
      subTotal: baseAmount * input.payload.rate,
    },
  ];
};

type TaskCInput = TaskAOutput & {
  invoiceItems: InvoiceItem[];
};

export const taskC = async (input: InvoiceItem[]): Promise<InvoiceItem[]> => {
  console.log('... inserting invoice items to database ...');
  console.log(input);
  return input;
};
