export interface VirtualApplicationFormData {
  firstName: string;
  lastName?: string;
  email: string;
  phone: string;
  course: string;
  gender: string;
  country: string;
  state: string;
  time: string;
  source: string;
  referrer: string;
}

export interface ActionResponse {
  success: boolean;
  message: string;
  errors?: {
    [K in keyof VirtualApplicationFormData]?: string[];
  };
}
