import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { PropertyDetailsPage } from "./pages/PropertyDetailsPage";
import { SavedPropertiesPage } from "./pages/SavedPropertiesPage";
import { BookingPage } from "./pages/BookingPage";
import { SearchResultsPage } from "./pages/SearchResultsPage";
import { BookingsPage } from "./pages/BookingsPage";
import { ProfileSettingsPage } from "./pages/ProfileSettingsPage";
import { ForPropertyManagersPage } from "./pages/ForPropertyManagersPage";
import { PropertyManagerAuthPage } from "./pages/PropertyManagerAuthPage";
import { PropertyManagerOnboardingPage } from "./pages/PropertyManagerOnboardingPage";
import { PropertyManagerDashboardPage } from "./pages/PropertyManagerDashboardPage";
import { AddPropertyPage } from "./pages/AddPropertyPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/search",
    Component: SearchResultsPage,
  },
  {
    path: "/property/:id",
    Component: PropertyDetailsPage,
  },
  {
    path: "/saved-properties",
    Component: SavedPropertiesPage,
  },
  {
    path: "/bookings",
    Component: BookingsPage,
  },
  {
    path: "/settings",
    Component: ProfileSettingsPage,
  },
  {
    path: "/for-property-managers",
    Component: ForPropertyManagersPage,
  },
  {
    path: "/booking/:id",
    Component: BookingPage,
  },
  {
    path: "/manager/auth",
    Component: PropertyManagerAuthPage,
  },
  {
    path: "/manager/onboarding",
    Component: PropertyManagerOnboardingPage,
  },
  {
    path: "/manager/dashboard",
    Component: PropertyManagerDashboardPage,
  },
  {
    path: "/manager/add-property",
    Component: AddPropertyPage,
  },
]);
