import { Link, useNavigate } from "react-router";
import Bookworm from "../../components/book/Bookworm";
import { login as requestLogin } from "../../api/memberApi";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";

function Login() {
  const [memberId, setMemberId] = useState("");
  const [memberPwd, setMemberPwd] = useState("");
  const [msg, setMsg] = useState("");
  const navi = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();

    requestLogin({ memberId, memberPwd })
      .then((res) => {
        login(res.data); // 토큰 저장 + 로그인한 회원 정보 저장
        navi("/books");
      })
      .catch((err) => {
        setMsg(err?.response?.data?.msg ?? "로그인에 실패했습니다.");
        // console.error(err.response.data);
      });
  };

  return (
    <section className="auth">
      <Bookworm className="auth-worm" />
      <div className="auth-card">
        <h1>오늘은 한 쪽만 읽어요</h1>
        <p className="lead">책벌레가 기다리고 있었어요.</p>
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="memberId">아이디</label>
            <input
              id="memberId"
              type="text"
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
              autoComplete="username"
              placeholder="아이디를 입력해 주세요"
            />
          </div>
          <div className="field">
            <label htmlFor="memberPwd">비밀번호</label>
            <input
              id="memberPwd"
              type="password"
              value={memberPwd}
              onChange={(e) => setMemberPwd(e.target.value)}
              autoComplete="current-password"
              placeholder="비밀번호를 입력해 주세요"
            />
          </div>
          {msg && (
            <p className="field-error" role="alert">
              {msg}
            </p>
          )}
          <button type="submit" className="btn btn-primary btn-block">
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
