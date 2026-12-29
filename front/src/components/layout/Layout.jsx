import { Link, NavLink, Outlet } from "react-router";

function Layout({ guest = false }) {
  return (
    <div className={guest ? "page page-guest" : "page"}>
      <header className="header">
        <div className="header-inner">
          <Link to="/missions" className="logo">
            <img src="/bookworm.svg" alt="" width="34" height="34" />
            READING QUEST
          </Link>
          <nav className="nav" aria-label="주요 메뉴">
            <NavLink to="/books">책 찾기</NavLink>
            <NavLink to="/missions">내 미션</NavLink>
          </nav>
          {guest ? (
            <div className="header-user">
              <NavLink to="/login">로그인</NavLink>
              <NavLink to="/signup">회원가입</NavLink>
            </div>
          ) : (
            <div className="header-user">
              <NavLink to="/mypage/edit">책벌레님</NavLink>
              <Link to="/login">로그아웃</Link>
            </div>
          )}
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
