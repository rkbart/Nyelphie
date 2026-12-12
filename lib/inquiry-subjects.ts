export const inquirySubjects = [
  "Grooming appointment",
  "Food advice",
  "Order help",
  "Delivery question",
  "Subscriptions",
  "Feedback",
] as const;

export type InquirySubject = (typeof inquirySubjects)[number];
