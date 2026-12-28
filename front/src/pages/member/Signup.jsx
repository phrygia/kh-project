import { Link, useNavigate } from "react-router";
import Bookworm from "../../components/book/Bookworm";
import { useState } from "react";
import { checkId, createMember } from "../../api/memberApi";

function Signup() {
  const [memberId, setMemberId] = useState("");
  const [memberIdMsg, setMemberIdMsg] = useState("");
  const [memberPwd, setMemberPwd] = useState("");
  const [memberPwdMsg, setMemberPwdMsg] = useState("");
  const [memberName, setMemberName] = useState("");
  const [memberNameMsg, setMemberNameMsg] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleCheckDuplicateId = () => {
    if (memberId.trim().length < 5 || memberId.trim().length > 15) {
      return setMemberIdMsg("아이디는 5~15자 이내의 영어/숫자만 입력가능해요.");
    }

    if (!/^[a-zA-Z0-9]{5,15}$/.test(memberId)) {
      return setMemberIdMsg("영문과 숫자 조합으로 5~15자 입력해주세요.");
    }

    checkId(memberId)
      .then((res) => {
        if (res?.status === 200) {
          setMemberIdMsg("사용할 수 있는 아이디예요.");
        }
      })
      .catch((res) => {
        setMemberIdMsg(res?.response?.data?.msg);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    /*
    if (!memberIdMsg.includes("사용할 수 있는")) {
      return setMemberIdMsg("아이디 중복 확인을 해주세요.");
    }

    if (
      memberPwd.trim().length < 8 ||
      memberPwd.trim().length > 20 ||
      !/^[a-zA-Z0-9]{8,20}$/.test(memberPwd)
    ) {
      setMemberPwdMsg("비밀번호는 8~20자 이내의 영어/숫자만 입력가능해요.");
    } else {
      setMemberPwdMsg("");
    }

    if (
      memberName.trim().length < 2 ||
      memberName.trim().length > 8 ||
      !/^[가-힣a-zA-Z0-9]{2,8}$/.test(memberName)
    ) {
      setMemberNameMsg("이름은 2~8자 이내의 한글/영어/숫자만 입력가능해요.");
    } else {
      setMemberNameMsg("");
    }

    if (memberPwdMsg.length > 0 || memberNameMsg.length > 0) {
      return;
    }
*/
    const member = {
      memberId,
      memberPwd,
      memberName,
    };

    createMember(member)
      .then((res) => {
        // console.log(res);
        navigate("/signup/complete");
      })
      .catch((err) => {
        console.error(err.response);
      });
  };

  return (
    <section className="auth">
      <Bookworm className="auth-worm" />
      <div className="auth-card">
        <h1>책벌레 친구 되기</h1>
        <p className="lead">세 가지만 알려주면 바로 시작할 수 있어요.</p>
        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="memberId">아이디</label>
            <div className="input-row">
              <input
                id="memberId"
                type="text"
                min={5}
                max={15}
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                required
                placeholder="5~15자 이내의 영어/숫자"
              />
              <button
                type="button"
                className="btn btn-soft"
                onClick={handleCheckDuplicateId}
              >
                중복 확인
              </button>
            </div>
            {memberIdMsg && (
              <p
                className={
                  memberIdMsg?.includes("사용할 수")
                    ? "field-ok"
                    : "field-error"
                }
                id="pwdError"
              >
                {memberIdMsg}
              </p>
            )}
          </div>
          <div className="field">
            <label htmlFor="memberPwd">비밀번호</label>
            <input
              id="memberPwd"
              type="password"
              min={8}
              max={20}
              placeholder="8~20자 이내의 영어/숫자"
              value={memberPwd}
              required
              onChange={(e) => setMemberPwd(e.target.value)}
            />
            {memberPwdMsg && (
              <p className="field-error" id="pwdError">
                {memberPwdMsg}
              </p>
            )}
          </div>
          <div className="field">
            <label htmlFor="memberName">이름</label>
            <input
              id="memberName"
              type="text"
              placeholder="2~8자 이내"
              value={memberName}
              required
              onChange={(e) => setMemberName(e.target.value)}
            />
            {memberNameMsg && (
              <p className="field-error" id="pwdError">
                {memberNameMsg}
              </p>
            )}
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            회원가입
          </button>
        </form>
        <p className="auth-foot">
          이미 회원이신가요? <Link to="/login">로그인</Link>
        </p>
      </div>
    </section>
  );
}

export default Signup;
