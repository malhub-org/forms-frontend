interface CustomField {
  display_name: string;
  value: string;
  variable_name: string;
}

interface Metadata {
  custom_fields: CustomField[];
}

export interface PaystackConfig {
  reference: string;
  email: string;
  firstName: string;
  lastName: string;
  amount: number; // Amount in kobo (NGN)
  key: string;
  metadata: Metadata;
}
