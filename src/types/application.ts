type Child = {
  fullName: string;
  age: string;
  gender: "MALE" | "FEMALE";
};

export type KidsVirtualProgrammeApplication = {
  parentFullName: string;
  parentEmail: string;
  parentPhone: string;
  city: string;
  preferredTime: "MORNING" | "AFTERNOON";
  numberOfChildren: "1" | "2" | "3" | "4" | "5";
  children: Child[];
  agreeToTerms: boolean;
  confirmChildAge: boolean;
};

type PhysicalChild = {
  fullName: string;
  age: string;
  gender: "MALE" | "FEMALE";
};

export type KidsPhysicalProgrammeApplication = {
  parentFullName: string;
  parentEmail: string;
  parentPhone: string;
  city: string;
  numberOfChildren: "1" | "2" | "3" | "4" | "5";
  children: PhysicalChild[];
  agreeToTerms: boolean;
  confirmChildAge: boolean;
};
