type ThemeColors = {
  bg: string;
  surface: string;
  text: string;
  subtext: string;
  line: string;
  lineSoft: string;
  accentA: string;
  accentB: string;
  shadow: string;
};

type Plan = "basic" | "pro" | "admin";

export type ClientConfig = {
  plan: Plan;
  defaults: {
    notes: string;
    currency: string;
    companiesUrl?: string;
    logoPath?: string;
  };
  agency: {
    name: string;
    email: string;
    phone: string;
    address: string;
    website: string;
  };
  bank_account: {
    bank_name: string;
    account_name: string;
    account_number: string;
    branch: string;
    swift_bic: string;
  };
  ui: {
    processChips: string[];
    colors: {
      dark: ThemeColors;
      light: ThemeColors;
    };
  };
  license: {
    url: string;
    lsKey: string;
  };
};

const CONFIG: ClientConfig = {
  plan: "basic",
  defaults: {
    notes:
      "Vehicle sold in inspected condition. Ownership transfer to be completed by the buyer. All payments are final unless otherwise agreed in writing.",
    currency: "LKR",
    companiesUrl:
      "https://devmedianltd.github.io/median_data/median_invoices/demo/companies.json",
    logoPath: "/median_logo.svg",
  },
  agency: {
    name: "AH Lanka Car Sale (PVT)Ltd",
    email: "admin@ahlankacarsale.com",
    phone: "+94 766 322 352",
    address: "160/1, Udawela, Ibbagamuwa, Kurunegala.",
    website: "www.ahlankacarsale.com",
  },
  bank_account: {
    bank_name: "Demo Bank",
    account_name: "John Doe",
    account_number: "000123456789",
    branch: "Demo Branch",
    swift_bic: "DEMOXXXX",
  },
  ui: {
    processChips: ["Verified Vehicles", "Trusted Dealer", "Certified Sale"],
    colors: {
      dark: {
        bg: "#0B0B0E",
        surface: "#111317",
        text: "#E5E7EB",
        subtext: "#A3A3A3",
        line: "#25272B",
        lineSoft: "#1C1F24",
        accentA: "#EA0E12", // Median brand orange
        accentB: "#08090B", // Median brand red
        shadow: "0 10px 30px rgba(0,0,0,.45)",
      },
      light: {
        bg: "#FFFFFF",
        surface: "#FFFFFF",
        text: "#111827",
        subtext: "#6B7280",
        line: "#E5E7EB",
        lineSoft: "#F3F4F6",
        accentA: "#EA0E12",
        accentB: "#08090B",
        shadow: "0 10px 30px rgba(16,24,40,.1)",
      },
    },
  },
  license: {
    url: "https://devmedianltd.github.io/median_data/median_invoices/demo/license.json",
    lsKey: "ahlanka:license",
  },
};

export default CONFIG;
