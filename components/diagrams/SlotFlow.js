// Slot generator: four inputs, one limit per half-hour, checked after import.

const INPUTS = ['Staffing', 'Leave', 'Training', 'Bookings'];

export default function SlotFlow() {
  return (
    <div className="diagram flow">
      <div className="flow-row four">
        {INPUTS.map((name) => (
          <div className="dg-box" key={name}>
            <strong>{name}</strong>
          </div>
        ))}
      </div>
      <div className="flow-link" aria-hidden="true" />
      <div className="dg-box accent">
        <strong>Recommended limit</strong>
        <span>One per half-hour</span>
      </div>
      <div className="flow-link" aria-hidden="true" />
      <div className="dg-box">
        <strong>Import</strong>
        <span>Make and a REST API, to the booking system</span>
      </div>
      <div className="flow-link" aria-hidden="true" />
      <div className="dg-box gate">
        <strong>Read back</strong>
        <span>Saved values must match the values sent</span>
      </div>
    </div>
  );
}
