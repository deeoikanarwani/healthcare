import { useEffect } from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {

  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          new Notification("Welcome to Healthcare App 🎉");
        }
      });
    }
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Dashboard</h1>

      <Link to="/analytics" className="mr-4 text-blue-500">
        Analytics
      </Link>

      <Link to="/patients" className="text-blue-500">
        Patients
      </Link>
    </div>
  );
};

export default Dashboard;