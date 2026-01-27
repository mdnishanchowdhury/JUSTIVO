import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import DashboardOverview from "../pages/Dashboard/DashboardOverview/DashboardOverview";
import CallLogs from "../pages/Dashboard/Call Logs/CallLogs";
import Appointments from "../pages/Dashboard/Appointments/Appointments";
import Settings from "../pages/Dashboard/Settings/Settings";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: DashboardOverview
            },
            {
                path:'callLogs',
                Component: CallLogs
            },
            {
                path:'appointments',
                Component: Appointments
            },
            {
                path:'settings',
                Component: Settings
            }

        ]
    },
]);