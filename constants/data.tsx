import { category } from "@/types/app";
import { FontAwesome } from "@expo/vector-icons";

// Income Categories
export const incomeCategories:category[] = [
  { 
    name: "Salary", 
    color: "#2A1456", 
    logo: () => <FontAwesome name="money" size={20} color="#2A1456" /> 
  },
  { 
    name: "Business", 
    color: "#3B1F72", 
    logo: () => <FontAwesome name="building" size={20} color="#3B1F72" /> 
  },
  { 
    name: "Freelance", 
    color: "#512C91", 
    logo: () => <FontAwesome name="laptop" size={20} color="#512C91" /> 
  },
  { 
    name: "Investments", 
    color: "#6A42AD", 
    logo: () => <FontAwesome name="line-chart" size={20} color="#6A42AD" /> 
  },
  { 
    name: "Gifts", 
    color: "#845EC2", 
    logo: () => <FontAwesome name="gift" size={20} color="#845EC2" /> 
  },
  { 
    name: "Refunds", 
    color: "#B39CD0", 
    logo: () => <FontAwesome name="undo" size={20} color="#B39CD0" /> 
  }
];

// Expense Categories
export const expenseCategories:category[] = [
  { 
    name: "Food", 
    color: "#FF6F61", 
    logo: () => <FontAwesome name="cutlery" size={20} color="#FF6F61" /> 
  },
  { 
    name: "Transport", 
    color: "#FF9671", 
    logo: () => <FontAwesome name="car" size={20} color="#FF9671" /> 
  },
  { 
    name: "Housing", 
    color: "#FFC75F", 
    logo: () => <FontAwesome name="home" size={20} color="#FFC75F" /> 
  },
  { 
    name: "Health", 
    color: "#F9F871", 
    logo: () => <FontAwesome name="heartbeat" size={20} color="#F9F871" /> 
  },
  { 
    name: "Shopping", 
    color: "#D65DB1", 
    logo: () => <FontAwesome name="shopping-bag" size={20} color="#D65DB1" /> 
  },
  { 
    name: "Entertainment", 
    color: "#FF9671", 
    logo: () => <FontAwesome name="gamepad" size={20} color="#FF9671" /> 
  },
  { 
    name: "Finance", 
    color: "#845EC2", 
    logo: () => <FontAwesome name="credit-card" size={20} color="#845EC2" /> 
  },
  { 
    name: "Education", 
    color: "#4B4453", 
    logo: () => <FontAwesome name="book" size={20} color="#4B4453" /> 
  },
  { 
    name: "Family", 
    color: "#2A1456", 
    logo: () => <FontAwesome name="users" size={20} color="#2A1456" /> 
  },
  { 
    name: "Others", 
    color: "#C3C3C3", 
    logo: () => <FontAwesome name="asterisk" size={20} color="#C3C3C3" /> 
  }
];
