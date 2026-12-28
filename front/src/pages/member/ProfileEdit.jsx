import Bookworm from '../../components/book/Bookworm'

function ProfileEdit() {
  return (
    <>
      <h1 className="page-title">회원정보 수정</h1>
      <div className="profile">
        <aside className="profile-card">
          <Bookworm />
          <p className="profile-name">책벌레님</p>
          <p className="profile-level">LV. 3 새싹 독서가</p>
          <p className="profile-date">2026년 11월 1일부터 함께했어요</p>
        </aside>
        <div>
          <form className="form panel">
            <fieldset>
              <legend>기본 정보</legend>
              <div className="field">
                <label htmlFor="memberId">아이디</label>
                <input id="memberId" type="text" defaultValue="bookworm" readOnly />
                <p className="field-hint">아이디는 바꿀 수 없어요.</p>
              </div>
              <div className="field">
                <label htmlFor="memberName">이름</label>
                <input id="memberName" type="text" autoComplete="name" defaultValue="책벌레" />
                <p className="field-hint">8자 이내로 적어 주세요.</p>
              </div>
            </fieldset>
            <fieldset>
              <legend>비밀번호 변경</legend>
              <div className="field">
                <label htmlFor="currentPwd">현재 비밀번호</label>
                <input id="currentPwd" type="password" autoComplete="current-password" />
              </div>
              <div className="field-pair">
                <div className="field">
                  <label htmlFor="newPwd">새 비밀번호</label>
                  <input id="newPwd" type="password" autoComplete="new-password" />
                </div>
                <div className="field">
                  <label htmlFor="newPwdCheck">새 비밀번호 확인</label>
                  <input id="newPwdCheck" type="password" autoComplete="new-password" />
                </div>
              </div>
            </fieldset>
            <div className="actions">
              <button type="button" className="btn btn-primary">수정 저장</button>
            </div>
          </form>
          <p className="leave">
            더 이상 이용하지 않으시나요? <button type="button" className="text-btn">회원 탈퇴</button>
          </p>
        </div>
      </div>
    </>
  )
}

export default ProfileEdit
