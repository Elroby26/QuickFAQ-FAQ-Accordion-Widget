const faqData = [
  {
    question: "What services does your web development team specialize in?",
    answer:
      "We build responsive web applications, marketing sites, and custom dashboards using modern HTML, CSS, and vanilla JavaScript. Our focus is on performance, accessibility, and polished user experiences for startups and growth-stage teams.",
  },
  {
    question: "How do you ensure the website feels fast on mobile devices?",
    answer:
      "We optimize assets, reduce render-blocking resources, and use lightweight code patterns. Every page is tested for loading speed and interaction smoothness so users feel the interface is fast and fluid on phones and tablets.",
  },
  {
    question: "Can you support existing design systems and brand guidelines?",
    answer:
      "Yes. We adapt to your brand palette, typography, and accessibility standards. Our team translates design systems into reusable HTML/CSS patterns that maintain visual consistency across products.",
  },
  {
    question: "How does the project kickoff and communication work?",
    answer:
      "We begin with a discovery session, define goals, then share regular progress updates. Communication is structured via email, video calls, and collaboration tools so stakeholders stay aligned from wireframe through launch.",
  },
  {
    question: "What is your approach to accessibility and inclusive design?",
    answer:
      "Accessibility is built into every component from the start. We use semantic markup, ARIA roles, keyboard navigation patterns, and contrast testing to ensure our work is usable by people with diverse abilities.",
  },
  {
    question: "Do you provide search engine optimization (SEO) support?",
    answer:
      "We create clean, semantic HTML and fast page loads, which are essential for SEO. In addition, we help structure content with proper headings, meta tags, and performance improvements for better discoverability.",
  },
  {
    question: "How do you handle maintenance and future updates?",
    answer:
      "After launch, we can support regular updates, feature enhancements, and security checks. Our code is documented and modular, making future changes faster and less error-prone for your team.",
  },
  {
    question: "Can you integrate analytics and user feedback tools?",
    answer:
      "Absolutely. We can connect analytics services, customer chat widgets, and feedback forms to help you learn from visitor behavior and make data-informed improvements.",
  },
];

const faqList = document.getElementById("faq-list");
const searchInput = document.getElementById("faq-search");
const expandAllButton = document.getElementById("expand-all");
const collapseAllButton = document.getElementById("collapse-all");
const emptyState = document.getElementById("empty-state");

let activeIndex = null;

function createFaqItem(item, index) {
  const faqItem = document.createElement("article");
  faqItem.className = "faq-item";
  faqItem.dataset.index = index;
  faqItem.role = "listitem";

  const button = document.createElement("button");
  button.className = "faq-trigger";
  button.type = "button";
  button.id = `faq-trigger-${index}`;
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", `faq-panel-${index}`);

  const heading = document.createElement("h2");
  heading.className = "faq-question";
  heading.textContent = item.question;

  const icon = document.createElement("span");
  icon.className = "faq-icon";
  icon.setAttribute("aria-hidden", "true");

  button.append(heading, icon);

  const panel = document.createElement("div");
  panel.className = "faq-panel-content";
  panel.id = `faq-panel-${index}`;
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-labelledby", button.id);
  panel.setAttribute("aria-hidden", "true");

  const content = document.createElement("p");
  content.className = "faq-text";
  content.textContent = item.answer;

  panel.appendChild(content);
  faqItem.append(button, panel);

  button.addEventListener("click", () => toggleFaq(index));
  button.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleFaq(index);
    }
  });

  return faqItem;
}

function updateFaqs(filteredFaqs) {
  faqList.innerHTML = "";

  if (filteredFaqs.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  filteredFaqs.forEach(({ item, originalIndex }, visibleIndex) => {
    const faqItem = createFaqItem(item, originalIndex);
    faqList.appendChild(faqItem);
  });

  if (activeIndex !== null) {
    const activeButton = document.querySelector(`#faq-trigger-${activeIndex}`);
    if (activeButton) {
      const activePanel = document.getElementById(`faq-panel-${activeIndex}`);
      openPanel(activeButton, activePanel, true);
    }
  }
}

function toggleFaq(index) {
  const selectedButton = document.getElementById(`faq-trigger-${index}`);
  const selectedPanel = document.getElementById(`faq-panel-${index}`);
  const isOpen = selectedButton.getAttribute("aria-expanded") === "true";

  if (isOpen) {
    closePanel(selectedButton, selectedPanel);
    activeIndex = null;
    return;
  }

  const openButtons = faqList.querySelectorAll(
    '.faq-trigger[aria-expanded="true"]',
  );
  openButtons.forEach((button) => {
    const targetPanel = document.getElementById(
      button.getAttribute("aria-controls"),
    );
    closePanel(button, targetPanel);
  });

  openPanel(selectedButton, selectedPanel);
  activeIndex = index;
}

function openPanel(button, panel, restore = false) {
  const faqItem = button.closest(".faq-item");
  faqItem.classList.add("is-open");
  button.setAttribute("aria-expanded", "true");
  panel.setAttribute("aria-hidden", "false");
  panel.classList.add("is-open");

  panel.style.maxHeight = panel.scrollHeight + "px";
  if (!restore) {
    panel.style.animation = "fadeIn 320ms ease";
  }
}

function closePanel(button, panel) {
  const faqItem = button.closest(".faq-item");
  faqItem.classList.remove("is-open");
  button.setAttribute("aria-expanded", "false");
  panel.setAttribute("aria-hidden", "true");
  panel.classList.remove("is-open");

  panel.style.maxHeight = panel.scrollHeight + "px";
  requestAnimationFrame(() => {
    panel.style.maxHeight = "0";
  });
}

function filterFaqs() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const results = faqData
    .map((item, index) => ({ item, originalIndex: index }))
    .filter(({ item }) => {
      return (
        item.question.toLowerCase().includes(searchValue) ||
        item.answer.toLowerCase().includes(searchValue)
      );
    });

  updateFaqs(results);
  highlightMatches(searchValue);
}

function highlightMatches(query) {
  const faqTexts = faqList.querySelectorAll(".faq-question, .faq-text");
  faqTexts.forEach((element) => {
    const text = element.textContent;
    if (!query) {
      element.innerHTML = escapeHtml(text);
      return;
    }

    const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
    const highlighted = escapeHtml(text).replace(regex, "<mark>$1</mark>");
    element.innerHTML = highlighted;
  });
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function expandAllFaqs() {
  const buttons = faqList.querySelectorAll(".faq-trigger");
  buttons.forEach((button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    openPanel(button, panel);
  });
  activeIndex = null;
}

function collapseAllFaqs() {
  const buttons = faqList.querySelectorAll(".faq-trigger");
  buttons.forEach((button) => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    closePanel(button, panel);
  });
  activeIndex = null;
}

searchInput.addEventListener("input", filterFaqs);
expandAllButton.addEventListener("click", expandAllFaqs);
collapseAllButton.addEventListener("click", collapseAllFaqs);

window.addEventListener("load", () => {
  updateFaqs(faqData.map((item, index) => ({ item, originalIndex: index })));
});
