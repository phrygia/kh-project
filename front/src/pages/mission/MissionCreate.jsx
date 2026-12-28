import MissionForm from "../../components/MissionForm";
import { books } from "../../data/sample";

function MissionCreate() {
  return (
    <div className="narrow">
      <h1 className="page-title">새 미션 만들기</h1>
      <p className="page-lead">
        작게 시작해도 좋아요. 목표는 언제든 바꿀 수 있어요.
      </p>
      <MissionForm book={books[0]} />
    </div>
  );
}

export default MissionCreate;
