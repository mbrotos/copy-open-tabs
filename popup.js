async function loadTabs() {
  const status = document.getElementById("status");
  const output = document.getElementById("output");

  try {
    const tabs = await chrome.tabs.query({});
    const urls = tabs
      .map(tab => tab.url)
      .filter(Boolean);

    output.value = urls.join("\n");
    status.textContent = `Loaded ${urls.length} tab URL${urls.length === 1 ? "" : "s"}.`;
  } catch (error) {
    status.textContent = "Failed to load tabs.";
    output.value = "";
    console.error(error);
  }
}

async function copyTabs() {
  const status = document.getElementById("status");
  const output = document.getElementById("output");

  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = "Copied to clipboard.";
  } catch (error) {
    output.focus();
    output.select();
    document.execCommand("copy");
    status.textContent = "Copied to clipboard.";
  }
}

document.getElementById("refresh").addEventListener("click", loadTabs);
document.getElementById("copy").addEventListener("click", copyTabs);

loadTabs();
