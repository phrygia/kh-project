import MissionForm from "../../components/MissionForm";
import { missions } from "../../data/sample";

function MissionEdit() {
  return (
    <div className="narrow">
      <h1 className="page-title">미션 수정</h1>
      <p className="page-lead">
        버겁다면 목표를 줄이거나 기간을 늘려도 괜찮아요.
      </p>
      <MissionForm book={missions[0].book} mission={missions[0]} edit />
    </div>
  );
}

export default MissionEdit;
