export const mockUser = {
  id: "u1",
  name: "Ahmed Khan",
  role: "Entrepreneur",
  email: "ahmed@nexus.io",
  avatar: "A",
  walletBalance: 25000,
};

export const mockMeetings = [
  {
    id: "m1",
    title: "Investor Call – Arhan VC",
    start: new Date().toISOString().slice(0,10) + "T10:00:00",
    end:   new Date().toISOString().slice(0,10) + "T11:00:00",
    backgroundColor: "#6c63ff",
    borderColor: "#6c63ff",
    extendedProps: { type: "confirmed", with: "Arhan VC" },
  },
  {
    id: "m2",
    title: "Pitch Review",
    start: new Date().toISOString().slice(0,10) + "T14:00:00",
    end:   new Date().toISOString().slice(0,10) + "T15:00:00",
    backgroundColor: "#10b981",
    borderColor: "#10b981",
    extendedProps: { type: "confirmed", with: "Nexus Team" },
  },
];

export const mockRequests = [
  { id: "r1", from: "Sarah Ahmed", role: "Investor",     time: "Tomorrow 3:00 PM",  topic: "Series A Discussion" },
  { id: "r2", from: "Ali Raza",    role: "Entrepreneur", time: "Friday 11:00 AM",   topic: "Product Demo" },
];

export const mockTransactions = [
  { id: "t1", type: "deposit",    amount: 10000, from: "Sarah Ahmed", to: "Ahmed Khan", status: "completed", date: "2025-05-01" },
  { id: "t2", type: "transfer",   amount: 5000,  from: "Ahmed Khan",  to: "Ali Raza",   status: "completed", date: "2025-05-03" },
  { id: "t3", type: "withdrawal", amount: 2000,  from: "Ahmed Khan",  to: "Bank",       status: "pending",   date: "2025-05-05" },
  { id: "t4", type: "deposit",    amount: 20000, from: "Nexus Fund",  to: "Ahmed Khan", status: "completed", date: "2025-05-06" },
];

export const mockDocuments = [
  { id: "d1", name: "Series A Term Sheet.pdf", status: "In Review", uploadedAt: "2025-05-02", size: "342 KB" },
  { id: "d2", name: "NDA – Arhan VC.pdf",      status: "Signed",    uploadedAt: "2025-04-28", size: "128 KB" },
  { id: "d3", name: "Product Roadmap Q2.pdf",  status: "Draft",     uploadedAt: "2025-05-05", size: "890 KB" },
];