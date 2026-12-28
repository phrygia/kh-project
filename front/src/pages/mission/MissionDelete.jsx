import { Link } from "react-router";
import Bookworm from "../../components/book/Bookworm";
import MissionDetail from "./MissionDetail";

// 미션 상세 위에 삭제 확인 모달이 열린 상태의 화면
function MissionDelete() {
  return (
    <>
      <div inert>
        <MissionDetail />
      </div>
      <div className="modal-back">
        <div
          className="modal"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="deleteTitle"
          aria-describedby="deleteDesc"
        >
          <Bookworm />
          <h2 id="deleteTitle">미션을 삭제할까요?</h2>
          <p id="deleteDesc">
            지금까지 쓴 독서 기록도 함께 사라져요. 부담스럽다면 목표를 줄여보는
            건 어때요?
          </p>
          <div className="modal-actions">
            <Link to="/missions/detail" className="btn btn-soft">
              취소
            </Link>
            <button type="button" className="btn btn-danger">
              미션 삭제
            </button>
          </div>
          <Link to="/missions/edit" className="link">
            목표 줄이러 가기
          </Link>
        </div>
      </div>
    </>
  );
}

export default MissionDelete;
