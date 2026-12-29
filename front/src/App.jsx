import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/layout/Layout";
import Login from "./pages/member/Login";
import Signup from "./pages/member/Signup";
import SignupComplete from "./pages/member/SignupComplete";
import ProfileEdit from "./pages/member/ProfileEdit";
import BookSearch from "./pages/book/BookSearch";
import BookDetail from "./pages/book/BookDetail";
import MissionList from "./pages/mission/MissionList";
import MissionCreate from "./pages/mission/MissionCreate";
import MissionDetail from "./pages/mission/MissionDetail";
import MissionEdit from "./pages/mission/MissionEdit";
import MissionDelete from "./pages/mission/MissionDelete";
import { PrivateRoute } from "./components/common/PrivateRoute";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route element={<Layout guest />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup/complete" element={<SignupComplete />} />
      </Route>

      <Route element={<Layout />}>
        <Route element={<PrivateRoute />}>
          <Route path="/mypage/edit" element={<ProfileEdit />} />
        </Route>

        <Route path="/books" element={<BookSearch key="results" />} />
        <Route
          path="/books/before"
          element={<BookSearch key="before" view="before" />}
        />
        <Route
          path="/books/empty"
          element={<BookSearch key="empty" view="empty" />}
        />
        <Route path="/books/detail/:isbn?" element={<BookDetail />} />
        <Route path="/missions" element={<MissionList />} />
        <Route path="/missions/new" element={<MissionCreate />} />
        <Route path="/missions/detail" element={<MissionDetail />} />
        <Route path="/missions/edit" element={<MissionEdit />} />
        <Route path="/missions/delete" element={<MissionDelete />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
