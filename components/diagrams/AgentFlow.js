// Agent OS: how a request becomes an answer, with a person before any action.

export default function AgentFlow() {
  return (
    <div className="diagram flow">
      <div className="dg-box">
        <strong>Request</strong>
        <span>Arrives in chat, often incomplete</span>
      </div>
      <div className="flow-link" aria-hidden="true" />
      <div className="dg-box accent">
        <strong>Lead agent</strong>
        <span>Splits the work, checks the results</span>
      </div>
      <div className="flow-link" aria-hidden="true" />
      <div className="flow-row">
        <div className="dg-box">
          <strong>Rules</strong>
          <span>Written procedures</span>
        </div>
        <div className="dg-box">
          <strong>Workers</strong>
          <span>Sort and draft</span>
        </div>
        <div className="dg-box">
          <strong>Data</strong>
          <span>Read only</span>
        </div>
      </div>
      <div className="flow-link" aria-hidden="true" />
      <div className="dg-box gate">
        <strong>A person approves</strong>
        <span>No approval, no change</span>
      </div>
      <div className="flow-link" aria-hidden="true" />
      <div className="dg-box result">
        <strong>Action, then a lesson written down</strong>
      </div>
    </div>
  );
}
