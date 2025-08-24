import { category } from "@/types/app";
import { FontAwesome } from "@expo/vector-icons";
import { lightTheme } from "./Colors";
import { vh } from "@/helpers/responsivesizes";

// Income Categories
export const incomeCategories:category[] = [
  { 
    name: "Salary", 
    color: "#2A1456", 
    logo: () => <FontAwesome name="money" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Business", 
    color: "#3B1F72", 
    logo: () => <FontAwesome name="building" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Freelance", 
    color: "#512C91", 
    logo: () => <FontAwesome name="laptop" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Investments", 
    color: "#6A42AD", 
    logo: () => <FontAwesome name="line-chart" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Gifts", 
    color: "#845EC2", 
    logo: () => <FontAwesome name="gift" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Refunds", 
    color: "#B39CD0", 
    logo: () => <FontAwesome name="undo" size={vh(2)} color={lightTheme.gray3} /> 
  }
];

// Expense Categories
export const expenseCategories:category[] = [
  { 
    name: "Food", 
    color: "#FF6F61", 
    logo: () => <FontAwesome name="cutlery" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Transport", 
    color: "#FF9671", 
    logo: () => <FontAwesome name="car" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Housing", 
    color: "#FFC75F", 
    logo: () => <FontAwesome name="home" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Health", 
    color: "#F9F871", 
    logo: () => <FontAwesome name="heartbeat" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Shopping", 
    color: "#D65DB1", 
    logo: () => <FontAwesome name="shopping-bag" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Entertainment", 
    color: "#FF9671", 
    logo: () => <FontAwesome name="gamepad" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Finance", 
    color: "#845EC2", 
    logo: () => <FontAwesome name="credit-card" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Education", 
    color: "#4B4453", 
    logo: () => <FontAwesome name="book" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Family", 
    color: "#2A1456", 
    logo: () => <FontAwesome name="users" size={vh(2)} color={lightTheme.gray3} /> 
  },
  { 
    name: "Others", 
    color: "#C3C3C3", 
    logo: () => <FontAwesome name="asterisk" size={vh(2)} color={lightTheme.gray3} /> 
  }
];
