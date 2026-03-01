import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppLayout from "./components/layouts/AppLayout";
import Dashboard from "./components/pages/Dashboard";
import Profile from "./components/pages/MyProfile";
import Documents from "./components/pages/Documents";
import Universities from "./components/pages/Universities";
import Appointments from "./components/pages/Appointments";
import VisaTracking from "./components/pages/VisaTracking";
import Task from "./components/pages/Tasks";
import Payment from "./components/pages/Payment";
import Notifications from "./components/pages/Notification";
import Settings from "./components/pages/Settings";

// Example empty pages (replace later)
// const Profile = () => <div>Profile Page</div>;
// const Documents = () => <div>Documents Page</div>;
// const Universities = () => <div>Universities Page</div>;
// const Appointments = () => <div>Appointments Page</div>;
// const Visa = () => <div>Visa Page</div>;
// const Tasks = () => <div>Tasks Page</div>;
// const Payments = () => <div>Payments Page</div>;
// const Notifications = () => <div>Notification Page</div>;
// const Settings = () => <div>Settings Page</div>;

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AppLayout children={undefined} />}></Route>
        <Route
          path="/"
          element={
            <AppLayout>
              <Dashboard />
            </AppLayout>
          }
        />

        <Route
          path="/profile"
          element={
            <AppLayout>
              <Profile />
            </AppLayout>
          }
        />
        <Route
          path="/documents"
          element={
            <AppLayout>
              <Documents />
            </AppLayout>
          }
        />
        <Route
          path="/universities"
          element={
            <AppLayout>
              <Universities />
            </AppLayout>
          }
        />
        <Route
          path="/appointments"
          element={
            <AppLayout>
              <Appointments />
            </AppLayout>
          }
        />
        <Route
          path="/visa"
          element={
            <AppLayout>
              <VisaTracking />
            </AppLayout>
          }
        />
        <Route
          path="/tasks"
          element={
            <AppLayout>
              <Task />
            </AppLayout>
          }
        />
        <Route
          path="/payments"
          element={
            <AppLayout>
              <Payment />
            </AppLayout>
          }
        />
        <Route
          path="/notifications"
          element={
            <AppLayout>
              <Notifications />
            </AppLayout>
          }
        />
        <Route
          path="/settings"
          element={
            <AppLayout>
              <Settings />
            </AppLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
