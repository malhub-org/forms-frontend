declare global {
  interface Window {
    PaystackPop: {
      setup: (config: {
        key: string;
        email: string;
        amount: number;
        currency?: string;
        ref?: string;
        metadata?: object;
        callback: () => void;
        onClose: () => void;
      }) => {
        openIframe: () => void;
      };
    };
  }
}

export {};
