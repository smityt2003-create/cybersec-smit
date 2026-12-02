// Update these links and the email address before publishing.
const PROFILE = {
  email: "smityt2003@gmail.com",
  github: "https://github.com/smityt2003-create",
  linkedin: "https://www.linkedin.com/in/gayakvad-smit-53291b39a/",
  instagram: "https://www.instagram.com/smit_gayakvad/"
};

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Safe browser-only demo terminal. It does not execute shell commands.
const output = document.getElementById("terminalOutput");
const terminalForm = document.getElementById("terminalForm");
const terminalInput = document.getElementById("terminalInput");
const commands = {
  help: "Available commands: help, about, skills, projects, contact, whoami, clear",
  about: "CyberSec | Smit — cybersecurity student learning security, networking, Linux and Python.",
  skills: "Security: Nmap, Wireshark, OpenVAS, Metasploit, OSINT\\nSystems: Kali Linux, Windows, Windows Server\\nCode: Python, C, HTML, CSS, JavaScript, SQL\\nNetworking: TCP/IP, DNS, VLAN, routing, VPN",
  projects: "ShopSecure AI — AI-assisted camera alert concept\\nWi-Fi Network Monitoring — ESP8266 learning project\\nSecurity Labs — authorized network and Linux practice",
  contact: "Use the contact form below to prepare an email.",
  whoami: "smit@cybersec — guest session / simulated terminal"
};
function addLine(text, className = "") {
  const p = document.createElement("p");
  p.textContent = text;
  if (className) p.className = className;
  output.appendChild(p);
  output.scrollTop = output.scrollHeight;
}
terminalForm.addEventListener("submit", event => {
  event.preventDefault();
  const command = terminalInput.value.trim().toLowerCase();
  if (!command) return;
  addLine(`smit@cybersec:~$ ${command}`);
  if (command === "clear") output.innerHTML = "";
  else if (commands[command]) commands[command].split("\\n").forEach(line => addLine(line));
  else addLine(`Command not found: ${command}. Type "help" for available commands.`, "terminal-error");
  terminalInput.value = "";
});
document.getElementById("clearTerminal").addEventListener("click", () => output.innerHTML = "");

// Contact form uses mailto: no message is sent to a server.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  if (PROFILE.email === "your-email@example.com") {
    document.getElementById("formNote").textContent = "Please edit PROFILE.email in script.js with your real email address first.";
    return;
  }
  const subject = encodeURIComponent(`Portfolio message from ${form.get("name")}`);
  const body = encodeURIComponent(`Name: ${form.get("name")}\\nEmail: ${form.get("email")}\\n\\n${form.get("message")}`);
  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
});

// Apply profile links from one configuration object.
const profileUrls = [PROFILE.github, PROFILE.linkedin, PROFILE.instagram];
document.querySelectorAll(".contact-links a").forEach((link, index) => {
  link.href = profileUrls[index];
});
