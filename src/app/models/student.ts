export interface Address {
    street: string;
    city: string;
    state: string;
    pincode: string;
  }
  
  export interface Subject {
    subject_name: string;
    subject_code: string;
    marks_obtained: number;
  }
  
  export interface Student {
    studentId: number;
    name: string;
    age: number;
    gender: string;
    address: Address;
    subjects: Subject[];
  }
  