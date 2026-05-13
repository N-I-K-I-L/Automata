// AlgoC.jsx — Apple Liquid Glass UI

import React, { useState, useMemo } from "react";
import { convertToC, EXAMPLE_ALGORITHM } from "../utils/converter";

function AlgoC() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [hasConverted, setHasConverted] = useState(false);

  // Line numbers for input
  const inputLineCount = useMemo(() => {
    const count = input.split("\n").length;
    return Math.max(count, 18);
  }, [input]);

  // Line numbers for output
  const outputLineCount = useMemo(() => {
    if (!output) return 18;
    return Math.max(output.split("\n").length, 18);
  }, [output]);

  const generateLineNumbers = (count) =>
    Array.from({ length: count }, (_, i) => i + 1).join("\n");

  // COPY
  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // LOAD EXAMPLE
  const loadExample = () => {
    setInput(EXAMPLE_ALGORITHM);
    setOutput("");
    setHasConverted(false);
  };

  // CLEAR
  const clearAll = () => {
    setInput("");
    setOutput("");
    setHasConverted(false);
  };

  // CONVERT
  const handleConvert = () => {
    const result = convertToC(input);
    setOutput(result);
    setHasConverted(true);
  };

  // Pipeline step
  const activeStep = !input.trim() ? 0 : !hasConverted ? 1 : 3;

  return (
    <>
      {/* ===== BACKGROUND ===== */}
      <div className="bg-canvas"></div>

      <div className="app-container">

        {/* ===== NAVBAR ===== */}
        <nav className="navbar">
          <div className="navbar-brand">
            <div className="navbar-title">
              Algorithm to C Program Conversion
            </div>
          </div>


        </nav>

        {/* ===== PIPELINE ===== */}
        <div className="pipeline">
          <div className={`pipeline-step ${activeStep >= 1 ? "active" : ""}`}>
            <div className="step-number">1</div>
            <div className="step-info">
              <span className="step-label">Lexical Analysis</span>
              <span className="step-desc">Tokenize keywords</span>
            </div>
          </div>

          <div className="pipeline-arrow">→</div>

          <div className={`pipeline-step ${activeStep >= 2 ? "active" : ""}`}>
            <div className="step-number">2</div>
            <div className="step-info">
              <span className="step-label">Syntax Analysis</span>
              <span className="step-desc">Parse grammar</span>
            </div>
          </div>

          <div className="pipeline-arrow">→</div>

          <div className={`pipeline-step ${activeStep >= 3 ? "active" : ""}`}>
            <div className="step-number">3</div>
            <div className="step-info">
              <span className="step-label">Code Generation</span>
              <span className="step-desc">Emit C code</span>
            </div>
          </div>
        </div>

        {/* ===== CONVERT BUTTON ===== */}
        <div className="convert-bar">
          <button className="btn btn-primary" onClick={handleConvert}>
            Compile to C
          </button>
        </div>

        {/* ===== EDITOR PANELS ===== */}
        <div className="editor-container">

          {/* INPUT PANEL */}
          <div className="editor-panel">
            <div className="panel-tab-bar">
              <div className="panel-tab">
                <span className="dot input-dot"></span>
                algorithm.pseudo
              </div>
              <div className="panel-actions">
                <button className="btn" onClick={loadExample}>Load Example</button>
                <button className="btn" onClick={clearAll}>Clear</button>
              </div>
            </div>
            <div className="editor-body">
              <div className="line-numbers">
                {generateLineNumbers(inputLineCount)}
              </div>
              <textarea
                className="editor-textarea"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setHasConverted(false);
                }}
                placeholder={`Enter your algorithm here...\n\nExample:\nSTART\nDECLARE a, b, sum\nINPUT a\nINPUT b\nsum = a + b\nPRINT sum\nEND`}
                spellCheck={false}
              />
            </div>
          </div>

          {/* OUTPUT PANEL */}
          <div className="editor-panel">
            <div className="panel-tab-bar">
              <div className="panel-tab">
                <span className="dot output-dot"></span>
                output.c
              </div>
              <div className="panel-actions">
                {output && (
                  <button
                    className={`btn btn-copy ${isCopied ? "copied" : ""}`}
                    onClick={copyToClipboard}
                  >
                    {isCopied ? "✓ Copied!" : "📋 Copy"}
                  </button>
                )}
              </div>
            </div>
            <div className="editor-body">
              <div className="line-numbers">
                {generateLineNumbers(outputLineCount)}
              </div>
              <pre className="output-code">
                {output ? (
                  output
                ) : (
                  <span className="output-placeholder">
                    {"// Compiled C code will appear here...\n// Write an algorithm and click 'Compile to C'"}
                  </span>
                )}
              </pre>
            </div>
          </div>

        </div>

        {/* ===== STATUS BAR ===== */}
        <div className="status-bar">
          <div className="status-left">
            <div className="status-item">
              <span className={`status-dot ${hasConverted ? "" : "idle"}`}></span>
              {hasConverted ? "Compiled successfully" : "Ready"}
            </div>
            <div className="status-item">
              Lines: {input.split("\n").filter(Boolean).length}
            </div>
          </div>
          <div className="status-right">
            <div className="status-item">Pseudo → C</div>
            <div className="status-item">UTF-8</div>
          </div>
        </div>

      </div>
    </>
  );
}

export default AlgoC;