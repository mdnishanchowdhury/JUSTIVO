import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import DashboardOverview from "../pages/Dashboard/DashboardOverview";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: DashboardOverview
            }
        ]
    },
]);