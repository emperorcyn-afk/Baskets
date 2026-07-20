export const ROUTES = {
  home: "/",
  login: "/auth/login",
  signup: "/auth/signup",
  dashboard: "/dashboard",
} as const;

export const AUTH_ROUTES = [ROUTES.login, ROUTES.signup] as const;

export const PROTECTED_ROUTE_PREFIXES = ["/dashboard", "/baskets", "/transactions", "/settings"] as const;
