import { Link } from "react-router";
import Bookworm from "../../components/book/Bookworm";

function Login() {
  return (
    <section className="auth">
      <Bookworm className="auth-worm" />
      <div className="auth-card">
        <h1>오늘은 한 쪽만 읽어요</h1>
        <p className="lead">책벌레가 기다리고 있었어요.</p>
        <form className="form">
          <div className="field">
            <label htmlFor="memberId">아이디</label>
            <input
              id="memberId"
              type="text"
              autoComplete="username"
              placeholder="아이디를 입력해 주세요"
            />
          </div>
          <div className="field">
            <label htmlFor="memberPwd">비밀번호</label>
            <input
              id="memberPwd"
              type="password"
              autoComplete="current-password"
              placeholder="비밀번호를 입력해 주세요"
            />
          </div>
          <button type="button" className="btn btn-primary btn-block">
            로그인
          </button>
        </form>
        <p className="auth-foot">
          아직 회원이 아니신가요? <Link to="/signup">회원가입</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
