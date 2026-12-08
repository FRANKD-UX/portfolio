import { safe } from "./utils.js";
const definitions = {
  agents: {
    title: "Agentic engineering workflow",
    context:
      "Simulation of the documented Azure Foundry lab. Agents run locally; inference is hosted on Azure. No model request is made.",
    steps: [
      "Developer scope",
      "Local agent client",
      "Specialist review",
      "Managed inference",
      "Evidence reconciliation",
    ],
    descriptions: [
      "Define a synthetic read-only repository assessment and permitted tools.",
      "An Ubuntu client coordinates local sessions. Local tools and hosted inference have separate data boundaries.",
      "Architecture, security and QA roles inspect separate scopes. Independent roles share the same inference deployment.",
      "Selected context crosses HTTPS to a managed model. Configured capacity is a limit, not observed throughput.",
      "The developer reconciles reports against source and actual test output before accepting any change.",
    ],
  },
  pipeline: {
    title: "CI/CD pipeline simulator",
    context:
      "Synthetic build and deployment gates. No code, infrastructure or production environment is changed.",
    steps: [
      "Source review",
      "Build",
      "Tests",
      "Security gate",
      "Deployment approval",
    ],
    descriptions: [
      "An reviewed synthetic change enters the pipeline.",
      "A deterministic fixture represents a successful static build.",
      "Tests check the synthetic application contract. A failure blocks downstream deployment.",
      "A synthetic policy check must pass. This does not represent a real security scan or certification.",
      "All simulated checks passed. A separate owner decision would still be required to deploy; this simulation never deploys.",
    ],
  },
  incident: {
    title: "Incident orchestration concept",
    context:
      "Conceptual Light House roadmap simulation using synthetic events. The real application currently implements only the Forge foundation.",
    steps: [
      "Monitoring event",
      "Classify impact",
      "Assign ownership",
      "Restoration evidence",
      "Guarded closure",
    ],
    descriptions: [
      "Synthetic monitor: link unavailable at Example Exchange. No real network event or customer record is used.",
      "Classify this fixture as service degradation affecting a synthetic service group. No real SLA duration is calculated.",
      "Assign the fixture to Network Operations; Support retains customer communication responsibility.",
      "A recovery event is evidence to review. It does not automatically close the incident.",
      "Closure is eligible only after the synthetic restoration check is explicitly confirmed. Real intake, persistence, SLA and Jira integration remain planned.",
    ],
  },
};
const states = new Map();
const stateFor = (id) => {
  if (!states.has(id))
    states.set(id, {
      step: 0,
      scenario: "success",
      blocked: false,
      confirmed: false,
    });
  return states.get(id);
};
export function renderLab(view = "lab:agents") {
  const id = view.split(":")[1] in definitions ? view.split(":")[1] : "agents";
  const definition = definitions[id],
    state = stateFor(id);
  return `<section class="modal lab-modal"><div class="modal__bar"><span>Engineering lab · synthetic data</span><button type="button" class="close" data-close aria-label="Close engineering lab">×</button></div><div class="modal__body"><h2>${definition.title}</h2><p class="lab-badge">${id === "incident" ? "Conceptual simulation · planned Light House functionality" : "Interactive simulation · runs locally in your browser"}</p><p>${definition.context}</p><nav class="lab-tabs" aria-label="Engineering demonstrations">${Object.entries(
    definitions,
  )
    .map(
      ([key, value]) =>
        `<button type="button" data-view="lab:${key}" ${key === id ? 'aria-current="page"' : ""}>${value.title}</button>`,
    )
    .join(
      "",
    )}</nav><div class="lab-controls"><label for="labScenario">Explore a scenario</label><select id="labScenario" data-lab="scenario" data-demo="${id}">${(id ===
  "agents"
    ? [
        ["success", "Sequential specialist review"],
        ["throttle", "Concurrent requests hit rate limit"],
      ]
    : id === "pipeline"
      ? [
          ["success", "All checks pass"],
          ["tests", "Tests fail"],
          ["security", "Security validation fails"],
        ]
      : [
          ["success", "Restoration review"],
          ["tenant", "Tenant boundary mismatch"],
        ]
  )
    .map(
      ([key, label]) =>
        `<option value="${key}" ${state.scenario === key ? "selected" : ""}>${label}</option>`,
    )
    .join(
      "",
    )}</select></div><ol class="lab-flow" aria-label="Simulation steps">${definition.steps.map((step, i) => `<li class="${i === state.step ? "is-current" : i < state.step ? "is-complete" : ""}" ${i === state.step ? 'aria-current="step"' : ""}><span>${i + 1}</span>${step}${id === "incident" ? " <small>Planned</small>" : ""}</li>`).join("")}</ol><div class="lab-output" role="status" aria-live="polite" aria-atomic="true"><h3>${state.blocked ? "Gate blocked" : definition.steps[state.step]}</h3><p>${safe(state.blocked ? blockedText(id, state) : definition.descriptions[state.step])}</p><p class="lab-progress">Step ${state.step + 1} of ${definition.steps.length} · ${state.blocked ? "Downstream actions blocked" : state.step === 4 ? "Simulation complete" : "Ready for next step"}</p></div>${id === "incident" && state.step === 3 ? `<label class="lab-confirm"><input type="checkbox" data-lab="confirm" data-demo="${id}" ${state.confirmed ? "checked" : ""}> Confirm synthetic restoration evidence reviewed</label>` : ""}<div class="lab-actions"><button type="button" class="ink-btn" data-lab="next" data-demo="${id}" ${state.step === 4 || state.blocked || (id === "incident" && state.step === 3 && !state.confirmed) ? "disabled" : ""}>Next step</button>${id === "agents" && state.blocked ? `<button type="button" class="ink-btn" data-lab="retry" data-demo="${id}">Retry sequentially</button>` : ""}<button type="button" class="ink-btn ink-btn--light" data-lab="reset" data-demo="${id}">Reset simulation</button></div><p class="catalog-note">${id === "agents" ? "No sustained-throughput claim. Results and provider charges would require independent measurement." : id === "pipeline" ? "A green simulation is neither real CI evidence nor authorization to publish." : "No connected monitoring, incident engine, persistence or operational SLA processing is claimed."}</p><button type="button" class="ink-btn ink-btn--light" data-view="case:${id === "agents" ? "azure-foundry-lab" : id === "incident" ? "light-house" : "pipelines"}">Read the related case study</button></div></section>`;
}
function blockedText(id, state) {
  if (id === "agents")
    return "Synthetic HTTP 429: specialists share a deployment limit. Preserve completed findings, reduce concurrency and retry the remaining scope. Nothing has been sent to Azure.";
  if (id === "pipeline")
    return state.scenario === "tests"
      ? "Synthetic test assertion failed. Security validation and deployment remain blocked until a corrected build is reviewed."
      : "Synthetic security policy failed. Deployment is blocked; a passing build cannot override this boundary.";
  return "Synthetic tenant mismatch: this event is rejected before customer-impact processing. No incident is created and no real tenant data is accessed.";
}
export function handleLab(event, host) {
  const control = event.target.closest("[data-lab]");
  if (!control) return false;
  const id = control.dataset.demo,
    state = stateFor(id),
    action = control.dataset.lab;
  if (action === "scenario") {
    state.scenario = control.value;
    state.step = 0;
    state.blocked = false;
    state.confirmed = false;
  }
  if (action === "reset") {
    state.step = 0;
    state.blocked = false;
    state.confirmed = false;
  }
  if (action === "confirm") state.confirmed = control.checked;
  if (action === "retry") {
    state.scenario = "success";
    state.blocked = false;
    state.step = 3;
  }
  if (action === "next" && !state.blocked && state.step < 4) {
    if (id === "incident" && state.step === 3 && !state.confirmed) return true;
    state.step++;
    state.blocked =
      (id === "agents" && state.step === 3 && state.scenario === "throttle") ||
      (id === "pipeline" &&
        ((state.step === 2 && state.scenario === "tests") ||
          (state.step === 3 && state.scenario === "security"))) ||
      (id === "incident" && state.step === 1 && state.scenario === "tenant");
  }
  host.innerHTML = renderLab("lab:" + id);
  const next = host.querySelector(`[data-lab="${action}"]`);
  (next && !next.disabled
    ? next
    : host.querySelector('[data-lab="reset"]')
  ).focus({ preventScroll: true });
  return true;
}
