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

export type Child = {
  fullName: string;
  age: string;
  gender: "male" | "female";
};

export type KidsVirtualProgrammeApplication = {
  parentFullName: string;
  parentEmail: string;
  parentMobileNumber: string;
  cityOfResidence: string;
  preferredDateTime: "morning" | "afternoon";
  numberOfChildren: "1" | "2" | "3" | "4" | "5";
  children: Child[];
  agreeToTerms: boolean;
  confirmChildAge: boolean;
};
