export const OFFICIAL_DECLARATIONS: Record<
  string,
  { title: string; authority: string; text: string }
> = {
  IBPS: {
    title: "IBPS PO / Clerk / SO / RRB Official Hand-Written Declaration",
    authority: "Institute of Banking Personnel Selection (ibps.in)",
    text: `I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.`
  },
  SBI: {
    title: "SBI PO / SBI Clerk (Junior Associates) Official Declaration",
    authority: "State Bank of India (sbi.co.in)",
    text: `I, _______ (Name of the candidate), Date of Birth ______ hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required. The signature, photograph and left-hand thumb impression is of mine.`
  },
  RBI: {
    title: "RBI Grade B / RBI Assistant Hand-Written Declaration",
    authority: "Reserve Bank of India (rbi.org.in)",
    text: `I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.`
  },
  NABARD: {
    title: "NABARD Grade A / B & LIC AAO Hand-Written Declaration",
    authority: "NABARD / LIC India",
    text: `I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required.`
  }
};
