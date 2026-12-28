import { Link } from "react-router";
import Bookworm from "../../components/book/Bookworm";
import WormProgress from "../../components/WormProgress";

function SignupComplete() {
  return (
    <section className="auth welcome">
      <div className="welcome-top">
        <svg className="confetti" viewBox="0 0 440 170" aria-hidden="true">
          <circle cx="58" cy="62" r="8" fill="#ff8fa6" />
          <circle cx="372" cy="120" r="7" fill="#7fbd50" />
          <circle cx="318" cy="24" r="6" fill="#ffc93c" />
          <rect
            x="92"
            y="112"
            width="20"
            height="9"
            rx="3"
            fill="#ffc93c"
            transform="rotate(-28)"
          />
          <rect
            x="350"
            y="58"
            width="20"
            height="9"
            rx="3"
            fill="#ff8fa6"
            transform="rotate(34)"
          />
          <rect
            x="112"
            y="28"
            width="18"
            height="9"
            rx="3"
            fill="#6cbfe0"
            transform="rotate(22)"
          />
          <path
            d="M28 122q9-13 18 0t18 0"
            stroke="#6cbfe0"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M384 82q8-12 16 0t16 0"
            stroke="#ffc93c"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
        <Bookworm className="auth-worm" party />
      </div>
      <div className="auth-card">
        <h1>가입을 축하해요!</h1>
        <p className="lead">이제 우리는 책벌레 친구예요.</p>

        <div className="member-card">
          <p className="member-card-title">독서 회원증</p>
          <p className="member-card-name">
            책벌레<small>님</small>
          </p>
          <WormProgress percent={0} label="경험치" />
          <p className="member-card-level">
            <strong>LV. 1</strong> <span>0 EXP</span>
          </p>
        </div>

        <Link to="/login" className="btn btn-primary btn-block">
          로그인하고 시작하기
        </Link>
        <p className="auth-foot">
          어떤 책이 있는지 궁금하다면 <Link to="/books">책 구경하기</Link>
        </p>
      </div>
    </section>
  );
}

export default SignupComplete;
