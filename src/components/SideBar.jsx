import React from 'react';

const SideBar = () => {
  return (
    <div
      className="d-flex flex-column justify-content-between bg-light"
      style={{ minHeight: '100vh', padding: '1.5rem 1rem', overflowX: 'hidden' }}
    >
      {/* Top items */}
      <div>
        <h5 className="mb-4">
          <i className="bi bi-inbox"></i>
          <button className="border-0 bg-transparent mx-2">Inbox</button>
        </h5>
        <h5 className="mb-4">
          <i className="bi bi-calendar3"></i>
          <button className="border-0 bg-transparent mx-2">Schedule</button>
        </h5>
        <h5 className="mb-4">
          <i className="bi bi-gear"></i>
          <button className="border-0 bg-transparent mx-2">Settings</button>
        </h5>
      </div>

      {/* Bottom sticky items */}
      <div className="mt-auto">
        <h5 className="mb-4">
          <i className="bi bi-info-circle"></i>
          <button className="border-0 bg-transparent mx-2">Help</button>
        </h5>
        <h5>
          <i className="bi bi-box-arrow-left"></i>
          <button className="border-0 bg-transparent mx-2">Logout</button>
        </h5>
      </div>
    </div>
  );
};

export default SideBar;
