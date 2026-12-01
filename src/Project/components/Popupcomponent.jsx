import React from 'react';
import Button from '../components/Button';

export default function Popupcomponent({ type, title, text, handleClose, trigger }) {
  const popupContainer = {
    position: "fixed",
    top: "0",
    left: "0",
    height: "100vh",
    width: "100vw",
    background: "rgba(0, 0, 0, 0.3)",
    zIndex: "1000",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const popupStyle = {
    position: "relative",
    width: "90%",
    maxWidth: "450px",
    zIndex: "1001",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
  };

  return (
    trigger && (
    <div style={popupContainer}>
      <div className={`alert ${type} fade show`} style={popupStyle}>
        <div className="alert-close d-flex justify-content-between align-items-start">
          <div className="d-flex flex-column text-start">
            <h4 className="mb-1">{title ? title : "Popup title"}</h4>
            <p className="mb-0">{text && text}</p>
          </div>
          <Button btnClass={"btn-close"} text={""} onClick={()=>handleClose(false)} />
        </div>
      </div>
    </div>
  ));
}
