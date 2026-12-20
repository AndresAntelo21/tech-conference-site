import { Route, Routes } from "react-router";
import MainLayout from "@/components/layout/MainLayout";
import HomePage from "@/pages/HomePage";
import SchedulePage from "@/pages/SchedulePage";
import SpeakersPage from "@/pages/SpeakersPage";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="schedule" element={<SchedulePage />} />
        <Route path="speakers" element={<SpeakersPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
