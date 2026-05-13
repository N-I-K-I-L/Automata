// styles.js

export const styles = {

  /* MAIN CONTAINER */
  container: {
    minHeight: "100vh",
    padding: window.innerWidth <= 768 ? "10px" : "16px",
    background: "#0d1117",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    boxSizing: "border-box",
    overflowX: "hidden",
  },

  /* HEADER */
  header: {
    textAlign: "center",
    marginBottom: window.innerWidth <= 768 ? "18px" : "24px",
    padding: window.innerWidth <= 768 ? "6px" : "10px",
  },

  title: {
    fontSize: window.innerWidth <= 768 ? "24px" : "34px",
    fontWeight: "700",
    color: "#00d9ff",
    margin: 0,
    textShadow: "0 0 12px rgba(0, 217, 255, 0.35)",
  },

  subtitle: {
    color: "#8b949e",
    fontSize: window.innerWidth <= 768 ? "12px" : "14px",
    marginTop: "8px",
    lineHeight: "1.4",
  },

  /* MAIN */
  main: {
    width: "100%",
    maxWidth: "1400px",
    margin: "0 auto",
  },

  /* TOP BUTTON */
  topButtonWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "18px",
  },

  convertBtnTop: {
    padding: window.innerWidth <= 768 ? "10px 18px" : "12px 26px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #00d9ff, #009dff)",
    color: "#ffffff",
    fontSize: window.innerWidth <= 768 ? "13px" : "14px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(0, 217, 255, 0.25)",
    transition: "all 0.25s ease",
  },

  /* PANELS */
  panelsWrapper: {
    display: "flex",
    gap: "18px",
    flexDirection: window.innerWidth <= 768 ? "column" : "row",
  },

  /* PANEL */
  panel: {
    flex: 1,
    width: "100%",
    minWidth: window.innerWidth <= 768 ? "100%" : "320px",
    background: "#161b22",
    borderRadius: "14px",
    padding: window.innerWidth <= 768 ? "12px" : "16px",
    border: "1px solid #2d333b",
    boxShadow: "0 4px 18px rgba(0,0,0,0.25)",
    boxSizing: "border-box",
  },

  /* PANEL HEADER */
  panelHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "12px",
  },

  panelTitle: {
    color: "#ffffff",
    fontSize: window.innerWidth <= 768 ? "16px" : "18px",
    fontWeight: "600",
    margin: 0,
  },

  panelActions: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },

  /* BUTTONS */
  secondaryBtn: {
    padding: window.innerWidth <= 768 ? "7px 10px" : "8px 12px",
    background: "#21262d",
    border: "1px solid #30363d",
    borderRadius: "8px",
    color: "#c9d1d9",
    cursor: "pointer",
    fontSize: window.innerWidth <= 768 ? "12px" : "13px",
    fontWeight: "500",
    transition: "0.25s ease",
  },

  copyBtn: {
    padding: window.innerWidth <= 768 ? "7px 10px" : "8px 14px",
    background: "linear-gradient(135deg, #00d9ff, #00b8d4)",
    border: "none",
    borderRadius: "8px",
    color: "#0d1117",
    cursor: "pointer",
    fontSize: window.innerWidth <= 768 ? "12px" : "13px",
    fontWeight: "700",
    transition: "0.25s ease",
    boxShadow: "0 3px 10px rgba(0, 217, 255, 0.25)",
  },

  /* TEXTAREA */
  textarea: {
    width: "100%",
    minHeight: window.innerWidth <= 768 ? "240px" : "330px",
    padding: window.innerWidth <= 768 ? "10px" : "12px",
    fontSize: window.innerWidth <= 768 ? "13px" : "14px",
    fontFamily: "'Fira Code', Consolas, monospace",
    background: "#0d1117",
    border: "1px solid #30363d",
    borderRadius: "10px",
    color: "#ffffff",
    resize: "vertical",
    outline: "none",
    lineHeight: "1.6",
    boxSizing: "border-box",
  },

  /* CODE BLOCK */
  codeBlock: {
    width: "100%",
    minHeight: window.innerWidth <= 768 ? "240px" : "330px",
    padding: window.innerWidth <= 768 ? "10px" : "12px",
    background: "#0d1117",
    border: "1px solid #30363d",
    borderRadius: "10px",
    color: "#c9d1d9",
    fontSize: window.innerWidth <= 768 ? "12px" : "13px",
    fontFamily: "'Fira Code', Consolas, monospace",
    lineHeight: "1.6",
    overflow: "auto",
    margin: 0,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    boxSizing: "border-box",
  },

};