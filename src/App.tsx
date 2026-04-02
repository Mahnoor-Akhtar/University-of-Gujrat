import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Programs from "./pages/Programs";
import HowToApply from "./pages/HowToApply";
import Eligibility from "./pages/Eligibility";
import FeeStructure from "./pages/FeeStructure";
import Scholarships from "./pages/Scholarships";
import ImportantDates from "./pages/ImportantDates";
import MeritLists from "./pages/MeritLists";
import TransferStudents from "./pages/TransferStudents";
import InternationalStudents from "./pages/InternationalStudents";
import FAQs from "./pages/FAQs";
import Undergraduate from "./pages/Undergraduate";
import Graduate from "./pages/Graduate";
import PhDPrograms from "./pages/PhDPrograms";
import OnlineLearning from "./pages/OnlineLearning";
import AcademicCalendar from "./pages/AcademicCalendar";
import ExamSchedule from "./pages/ExamSchedule";
import StudentHandbook from "./pages/StudentHandbook";
import FacultyDirectory from "./pages/FacultyDirectory";
import FacultyPage from "./pages/FacultyPage";
import ResearchAI from "./pages/ResearchAI";
import ResearchBiotech from "./pages/ResearchBiotech";
import ResearchEngineering from "./pages/ResearchEngineering";
import ResearchSocialSciences from "./pages/ResearchSocialSciences";
import ResearchCenters from "./pages/ResearchCenters";
import Publications from "./pages/Publications";
import FundingGrants from "./pages/FundingGrants";
import Collaborations from "./pages/Collaborations";
import ResearchEthics from "./pages/ResearchEthics";
import StudentSocieties from "./pages/StudentSocieties";
import Sports from "./pages/Sports";
import LibraryPage from "./pages/LibraryPage";
import Hostels from "./pages/Hostels";
import Transport from "./pages/Transport";
import HealthCenter from "./pages/HealthCenter";
import CareerServices from "./pages/CareerServices";
import ITSupport from "./pages/ITSupport";
import CafeteriaPage from "./pages/CafeteriaPage";
import AdmissionsHub from "./pages/AdmissionsHub";
import NewsEvents from "./pages/NewsEvents";
import ResearchHub from "./pages/ResearchHub";
import CampusLifeHub from "./pages/CampusLifeHub";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admissions" element={<AdmissionsHub />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="/research" element={<ResearchHub />} />
          <Route path="/campus-life" element={<CampusLifeHub />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/how-to-apply" element={<HowToApply />} />
          <Route path="/eligibility" element={<Eligibility />} />
          <Route path="/fee-structure" element={<FeeStructure />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/important-dates" element={<ImportantDates />} />
          <Route path="/merit-lists" element={<MeritLists />} />
          <Route path="/transfer-students" element={<TransferStudents />} />
          <Route path="/international-students" element={<InternationalStudents />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/undergraduate" element={<Undergraduate />} />
          <Route path="/graduate" element={<Graduate />} />
          <Route path="/phd-programs" element={<PhDPrograms />} />
          <Route path="/online-learning" element={<OnlineLearning />} />
          <Route path="/academic-calendar" element={<AcademicCalendar />} />
          <Route path="/exam-schedule" element={<ExamSchedule />} />
          <Route path="/student-handbook" element={<StudentHandbook />} />
          <Route path="/faculty-directory" element={<FacultyDirectory />} />
          <Route path="/faculty/engineering" element={<FacultyPage slug="engineering" />} />
          <Route path="/faculty/sciences" element={<FacultyPage slug="sciences" />} />
          <Route path="/faculty/arts" element={<FacultyPage slug="arts" />} />
          <Route path="/faculty/business" element={<FacultyPage slug="business" />} />
          <Route path="/faculty/medicine" element={<FacultyPage slug="medicine" />} />
          <Route path="/faculty/law" element={<FacultyPage slug="law" />} />
          <Route path="/research/ai-computing" element={<ResearchAI />} />
          <Route path="/research/biotechnology" element={<ResearchBiotech />} />
          <Route path="/research/engineering" element={<ResearchEngineering />} />
          <Route path="/research/social-sciences" element={<ResearchSocialSciences />} />
          <Route path="/research/centers" element={<ResearchCenters />} />
          <Route path="/research/publications" element={<Publications />} />
          <Route path="/research/funding" element={<FundingGrants />} />
          <Route path="/research/collaborations" element={<Collaborations />} />
          <Route path="/research/ethics" element={<ResearchEthics />} />
          <Route path="/campus/societies" element={<StudentSocieties />} />
          <Route path="/campus/sports" element={<Sports />} />
          <Route path="/campus/library" element={<LibraryPage />} />
          <Route path="/campus/hostels" element={<Hostels />} />
          <Route path="/campus/transport" element={<Transport />} />
          <Route path="/campus/health" element={<HealthCenter />} />
          <Route path="/campus/careers" element={<CareerServices />} />
          <Route path="/campus/it-support" element={<ITSupport />} />
          <Route path="/campus/cafeteria" element={<CafeteriaPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
