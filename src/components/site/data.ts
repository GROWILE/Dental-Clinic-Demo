export const CLINIC = {
  name: "Dentora",
  tagline: "Smile Brighter. Live Healthier.",
  phone: "8754021440",
  phoneRaw: "918754021440",
  email: "hello@dentoraclinic.in",
  address: "3/1713, New Guruvayurappan nagar, Vavipalayam, Tirupur",
  hours: [
    { day: "Mon – Sat", time: "9:00 AM – 8:00 PM" },
    { day: "Sunday", time: "10:00 AM – 1:00 PM" },
  ],
};

export const SERVICES = [
  { icon: "tooth", title: "General Dentistry", short: "Routine check-ups and cleaning for long-lasting oral health.", long: "Check-ups, scaling, fillings and preventive care that keep your teeth healthy for life." },
  { icon: "braces", title: "Orthodontics", short: "Straighten your smile with braces and clear aligners.", long: "Metal, ceramic and invisible aligners planned with digital scans for a confident, aligned smile." },
  { icon: "implant", title: "Dental Implants", short: "Restore missing teeth with natural-looking implants.", long: "Titanium implants and crowns that look, feel and work like your own teeth." },
  { icon: "sparkle", title: "Cosmetic Dentistry", short: "Whitening and veneers for a naturally bright smile.", long: "Teeth whitening, veneers and smile makeovers designed around your face." },
  { icon: "root", title: "Root Canal", short: "Painless root canal treatment with modern rotary tools.", long: "Single-sitting, comfortable root canal treatment that saves your natural tooth." },
  { icon: "child", title: "Kids Dentistry", short: "Gentle, friendly care for little smiles.", long: "Fluoride, sealants and a calm, playful environment so children love visiting the dentist." },
] as const;

export const REVIEWS = [
  { name: "Priya Raman", text: "Exceptional service! The staff is caring, professional, and made my visit so easy. My root canal was completely painless.", rating: 5 },
  { name: "Karthik S.", text: "Got my aligners here. The doctor explained every step clearly and the results are amazing. Highly recommend Dentora.", rating: 5 },
  { name: "Meena Lakshmi", text: "Very clean clinic and modern equipment. My kids actually look forward to their dental visits now!", rating: 5 },
  { name: "Arjun Prakash", text: "Teeth whitening gave me a brand new smile before my wedding. Friendly team and on-time appointments.", rating: 5 },
  { name: "Divya N.", text: "Implant procedure was smooth and well explained. Feels just like my natural tooth.", rating: 4 },
  { name: "Rahul Venkat", text: "Best dental clinic in T. Nagar. Transparent pricing and no unnecessary treatments.", rating: 5 },
];
