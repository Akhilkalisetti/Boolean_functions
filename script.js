// Generic update function
function updateGate(type, inputs, outputId) {
  let result;

  switch (type) {
    case "AND":
      result = inputs.every(Boolean) ? 1 : 0;
      break;
    case "OR":
      result = inputs.some(Boolean) ? 1 : 0;
      break;
    case "NOT":
      result = inputs[0] ? 0 : 1;
      break;
    default:
      result = 0;
  }

  const output = document.getElementById(outputId);
  output.textContent = result;
}

// Attach event listeners
function init() {
  // AND Gate
  const andA = document.getElementById("andA");
  const andB = document.getElementById("andB");
  [andA, andB].forEach(el =>
    el.addEventListener("change", () =>
      updateGate("AND", [andA.checked, andB.checked], "andResult")
    )
  );

  // OR Gate
  const orA = document.getElementById("orA");
  const orB = document.getElementById("orB");
  [orA, orB].forEach(el =>
    el.addEventListener("change", () =>
      updateGate("OR", [orA.checked, orB.checked], "orResult")
    )
  );

  // NOT Gate
  const notA = document.getElementById("notA");
  notA.addEventListener("change", () =>
    updateGate("NOT", [notA.checked], "notResult")
  );
}

// Run after DOM loads
document.addEventListener("DOMContentLoaded", init);
