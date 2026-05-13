// ===============================================
// ADVANCED ALGORITHM TO C CONVERTER
// ULTRA CLEAN PROFESSIONAL VERSION
// ===============================================

// ===============================================
// NORMALIZER
// ===============================================

const normalizeAlgorithm = text =>
  text
    .replace(/←/g, "=")
    .replace(/\bREAD\b/gi, "INPUT")
    .replace(/\bWRITE\b/gi, "PRINT")
    .replace(/\bDISPLAY\b/gi, "PRINT")
    .replace(/\bENDIF\b/gi, "END IF")
    .replace(/\bENDFOR\b/gi, "END FOR")
    .replace(/\bENDWHILE\b/gi, "END WHILE")
    .replace(/\bENDSWITCH\b/gi, "END SWITCH")
    .replace(/\bSTOP\b/gi, "END")
    .replace(/\bBEGIN\b/gi, "START")
    .replace(/Step\s+\d+\s*:/gi, "")
    .replace(/\t/g, "    ");

// ===============================================
// CONDITION CONVERTER
// ===============================================

const convertCondition = condition =>
  condition
    .replace(/\bAND\b/gi, "&&")
    .replace(/\bOR\b/gi, "||")
    .replace(/\bNOT\b/gi, "!")
    .replace(/<>/g, "!=")
    .replace(/([^!<>=])=([^=])/g, "$1==$2");

// ===============================================
// MAIN CONVERTER
// ===============================================

export const convertToC = input => {

  input = normalizeAlgorithm(input);

  if (!input.trim())
    return "// Please enter an algorithm";

  const lines = input.split("\n").map(line => line.trim()).filter(Boolean);

  let code = `#include <stdio.h>

int main() {

`;

  let indent = "    ";

  const declaredVars = new Set();
  const blockStack = [];
  const errors = [];

  let hasStart = false;
  let hasEnd = false;

  // ===========================================
  // PROCESS LINES
  // ===========================================

  lines.forEach((original, index) => {

    const lineNo = index + 1;
    const trimmed = original.toUpperCase();

    // ===========================================
    // START
    // ===========================================

    if (trimmed === "START")
      return hasStart = true;

    // ===========================================
    // END
    // ===========================================

    if (trimmed === "END") {

      hasEnd = true;

      while (blockStack.length)
        blockStack.pop(),
        indent = indent.slice(0, -4),
        code += `${indent}}\n`;

      return;
    }

    // ===========================================
    // DECLARE
    // ===========================================

    if (trimmed.startsWith("DECLARE"))
      return original.replace(/DECLARE/i, "").split(",").map(v => v.trim()).filter(Boolean).forEach(v => declaredVars.add(v));

    // ===========================================
    // INPUT
    // ===========================================

    if (trimmed.startsWith("INPUT"))
      return original.replace(/INPUT/i, "").split(",").map(v => v.trim()).filter(Boolean).forEach(v => {
        code += `${indent}printf("Enter ${v}: ");\n`;
        code += `${indent}scanf("%d", &${v});\n`;
      });

    // ===========================================
    // PRINT
    // ===========================================

    if (trimmed.startsWith("PRINT")) {

      const value = original.replace(/PRINT/i, "").trim();

      return code += /^".*"$/.test(value)
        ? `${indent}printf(${value});\n`
        : `${indent}printf("%d\\n", ${value});\n`;
    }

    // ===========================================
    // IF
    // ===========================================

    if (trimmed.startsWith("IF ")) {

      const condition = original.replace(/IF/i, "").replace(/THEN/i, "").trim();

      code += `${indent}if (${convertCondition(condition)}) {\n`;

      indent += "    ";

      return blockStack.push("IF");
    }

    // ===========================================
    // ELSE
    // ===========================================

    if (trimmed === "ELSE")
      return indent = indent.slice(0, -4),
        code += `${indent}} else {\n`,
        indent += "    ";

    // ===========================================
    // END IF
    // ===========================================

    if (trimmed === "END IF")
      return blockStack.pop(),
        indent = indent.slice(0, -4),
        code += `${indent}}\n`;

    // ===========================================
    // FOR LOOP
    // ===========================================

    if (trimmed.startsWith("FOR ")) {

      const match = original.match(/FOR\s+(\w+)\s*=\s*(.+)\s+TO\s+(.+?)(?:\s+STEP\s+(.+))?$/i);

      if (!match)
        return errors.push(`Line ${lineNo}: Invalid FOR syntax`);

      const [, loopVar, start, end, step] = match;

      code += `${indent}for (${loopVar} = ${start}; ${loopVar} <= ${end}; ${loopVar} += ${step || 1}) {\n`;

      indent += "    ";

      return blockStack.push("FOR");
    }

    // ===========================================
    // END FOR
    // ===========================================

    if (trimmed === "END FOR")
      return blockStack.pop(),
        indent = indent.slice(0, -4),
        code += `${indent}}\n`;

    // ===========================================
    // WHILE
    // ===========================================

    if (trimmed.startsWith("WHILE ")) {

      const condition = original.replace(/WHILE/i, "").trim();

      code += `${indent}while (${convertCondition(condition)}) {\n`;

      indent += "    ";

      return blockStack.push("WHILE");
    }

    // ===========================================
    // END WHILE
    // ===========================================

    if (trimmed === "END WHILE")
      return blockStack.pop(),
        indent = indent.slice(0, -4),
        code += `${indent}}\n`;

    // ===========================================
    // REPEAT
    // ===========================================

    if (trimmed === "REPEAT")
      return code += `${indent}do {\n`,
        indent += "    ",
        blockStack.push("REPEAT");

    // ===========================================
    // REPEAT UNTIL condition
    // ===========================================

    if (trimmed.startsWith("REPEAT UNTIL ")) {

      const condition = original.replace(/REPEAT UNTIL/i, "").trim();

      code += `${indent}do {\n`;

      indent += "    ";

      code += `${indent}// statements\n`;

      indent = indent.slice(0, -4);

      return code += `${indent}} while (!(${convertCondition(condition)}));\n`;
    }

    // ===========================================
    // UNTIL
    // ===========================================

    if (trimmed.startsWith("UNTIL ")) {

      const condition = original.replace(/UNTIL/i, "").trim();

      return blockStack.pop(),
        indent = indent.slice(0, -4),
        code += `${indent}} while (!(${convertCondition(condition)}));\n`;
    }

    // ===========================================
    // SWITCH
    // ===========================================

    if (trimmed.startsWith("SWITCH ")) {

      const variable = original.replace(/SWITCH/i, "").trim();

      code += `${indent}switch (${variable}) {\n`;

      indent += "    ";

      return blockStack.push("SWITCH");
    }

    // ===========================================
    // CASE
    // ===========================================

    if (trimmed.startsWith("CASE ")) {

      indent = indent.slice(0, -4);

      const value = original.replace(/CASE/i, "").trim();

      code += `${indent}case ${value}:\n`;

      indent += "    ";

      return;
    }

    // ===========================================
    // DEFAULT
    // ===========================================

    if (trimmed === "DEFAULT") {

      indent = indent.slice(0, -4);

      code += `${indent}default:\n`;

      indent += "    ";

      return;
    }

    // ===========================================
    // BREAK
    // ===========================================

    if (trimmed === "BREAK")
      return code += `${indent}break;\n`;

    // ===========================================
    // CONTINUE
    // ===========================================

    if (trimmed === "CONTINUE")
      return code += `${indent}continue;\n`;

    // ===========================================
    // END SWITCH
    // ===========================================

    if (trimmed === "END SWITCH")
      return blockStack.pop(),
        indent = indent.slice(0, -4),
        code += `${indent}}\n`;

    // ===========================================
    // ASSIGNMENT
    // ===========================================

    if (/^[a-zA-Z_][a-zA-Z0-9_\[\]]*\s*=/.test(original)) {

      const parts = original.split("=");
      const left = parts[0].trim();
      const right = parts.slice(1).join("=").trim();

      return code += `${indent}${left} = ${right};\n`;
    }

    // ===========================================
    // UNKNOWN
    // ===========================================

    errors.push(`Line ${lineNo}: Unknown statement -> ${original}`);

  });

  // ===========================================
  // VALIDATION
  // ===========================================

  if (!hasStart)
    errors.push("Algorithm missing START");

  if (!hasEnd)
    errors.push("Algorithm missing END");

  if (blockStack.length)
    errors.push(`Unclosed block(s): ${blockStack.join(", ")}`);

  // ===========================================
  // SHOW ERRORS
  // ===========================================

  if (errors.length)
    return `
========================================
ALGORITHM ERRORS
========================================

${errors.map(e => `• ${e}`).join("\n")}

========================================
HOW TO FIX
========================================

1. Add START and END
2. Close all blocks
3. Use proper syntax
4. Declare variables properly
`;

  // ===========================================
  // VARIABLE DECLARATIONS
  // ===========================================

  let declarations = "";

  declaredVars.forEach(v =>
    declarations += /\[\d+\]/.test(v)
      ? `    int ${v};\n`
      : `    int ${v} = 0;\n`
  );

  code = code.replace(
    "int main() {\n\n",
    `int main() {\n\n${declarations}\n`
  );

  // ===========================================
  // RETURN
  // ===========================================

  code += `

    return 0;
}`;

  return code;
};

// ===============================================
// EXAMPLE ALGORITHM
// ===============================================

export const EXAMPLE_ALGORITHM = `START

DECLARE a, b, c, largest

INPUT a
INPUT b
INPUT c

IF a > b AND a > c THEN
    largest = a
    PRINT "A is the largest"
ELSE
    IF b > c THEN
        largest = b
        PRINT "B is the largest"
    ELSE
        largest = c
        PRINT "C is the largest"
    END IF
END IF

PRINT largest

END`;