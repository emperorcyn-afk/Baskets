import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Car,
  GraduationCap,
  Home,
  Plane,
  Shield,
  UtensilsCrossed,
} from "lucide-react";

export type Basket = {
  id: string;
  name: string;
  icon: LucideIcon;
  balance: number;
  goal: number;
  color: string;
};

export type ActivityStatus = "completed" | "pending" | "failed";

export type Activity = {
  id: string;
  merchant: string;
  category: string;
  basket: string;
  amount: number;
  date: string;
  status: ActivityStatus;
};

export type AutomationStep = {
  id: string;
  label: string;
  description: string;
  time: string;
};

export type SpendingCategory = {
  name: string;
  value: number;
  color: string;
};

export const dashboardUser = {
  name: "Alexandra Okonkwo",
  initials: "AO",
  totalBalance: 12450.0,
};

export const baskets: Basket[] = [
  { id: "1", name: "Food", icon: UtensilsCrossed, balance: 840, goal: 1000, color: "var(--chart-1)" },
  { id: "2", name: "Rent", icon: Home, balance: 2200, goal: 2200, color: "var(--chart-2)" },
  { id: "3", name: "Transport", icon: Car, balance: 320, goal: 500, color: "var(--chart-3)" },
  { id: "4", name: "Emergency", icon: Shield, balance: 4500, goal: 10000, color: "var(--chart-4)" },
  { id: "5", name: "Business", icon: Briefcase, balance: 1850, goal: 3000, color: "var(--chart-5)" },
  { id: "6", name: "Education", icon: GraduationCap, balance: 1200, goal: 2000, color: "var(--chart-2)" },
  { id: "7", name: "Vacation", icon: Plane, balance: 1540, goal: 5000, color: "var(--chart-1)" },
];

export const automationSteps: AutomationStep[] = [
  {
    id: "1",
    label: "Salary Received",
    description: "₦850,000 deposited from Acme Corp",
    time: "Jul 1, 9:00 AM",
  },
  {
    id: "2",
    label: "Rule Executed",
    description: "Monthly allocation rule triggered",
    time: "Jul 1, 9:01 AM",
  },
  {
    id: "3",
    label: "Money Allocated",
    description: "Distributed across 7 baskets",
    time: "Jul 1, 9:01 AM",
  },
  {
    id: "4",
    label: "Notifications Sent",
    description: "Email and push alerts delivered",
    time: "Jul 1, 9:02 AM",
  },
];

export const recentActivities: Activity[] = [
  {
    id: "1",
    merchant: "Shoprite",
    category: "Groceries",
    basket: "Food",
    amount: -42.5,
    date: "Jul 19, 2026",
    status: "completed",
  },
  {
    id: "2",
    merchant: "Uber",
    category: "Transport",
    basket: "Transport",
    amount: -18.75,
    date: "Jul 19, 2026",
    status: "completed",
  },
  {
    id: "3",
    merchant: "Acme Corp",
    category: "Salary",
    basket: "—",
    amount: 3200.0,
    date: "Jul 18, 2026",
    status: "completed",
  },
  {
    id: "4",
    merchant: "Netflix",
    category: "Entertainment",
    basket: "Food",
    amount: -15.99,
    date: "Jul 17, 2026",
    status: "pending",
  },
  {
    id: "5",
    merchant: "AWS",
    category: "Business",
    basket: "Business",
    amount: -89.0,
    date: "Jul 16, 2026",
    status: "failed",
  },
];

export const monthlySpending: SpendingCategory[] = [
  { name: "Food", value: 1240, color: "var(--chart-1)" },
  { name: "Rent", value: 2200, color: "var(--chart-2)" },
  { name: "Transport", value: 480, color: "var(--chart-3)" },
  { name: "Business", value: 920, color: "var(--chart-4)" },
  { name: "Other", value: 610, color: "var(--chart-5)" },
];

export const budgetRemaining = 4280;
