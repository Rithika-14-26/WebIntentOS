
// ==========================================
// WEBINTENTOS - COMPLETE COMMAND SYSTEM
// ==========================================

// LAPTOP DATABASE (DEMO VALUES)

const laptops = [
    {
        id: 1,
        name: "MacBook Air M5",
        brand: "Apple",
        processor: "Apple M5",
        ram: "16GB",
        storage: "512GB SSD",
        display: "13.6-inch",
        graphics: "Integrated Apple GPU",
        battery: "Up to 18 hours",
        price: 137990
    },
    {
        id: 2,
        name: "Dell XPS 13",
        brand: "Dell",
        processor: "Intel Core Ultra 7",
        ram: "16GB",
        storage: "512GB SSD",
        display: "13.4-inch",
        graphics: "Integrated Intel Graphics",
        battery: "52Wh",
        price: 180990
    },
    {
        id: 3,
        name: "HP Spectre x360",
        brand: "HP",
        processor: "Intel Core i7",
        ram: "16GB",
        storage: "512GB SSD",
        display: "13.5-inch",
        graphics: "Intel Iris Xe",
        battery: "Varies by model",
        price: 161990
    }
];

// ==========================================
// HTML ELEMENTS
// ==========================================

const commandInput = document.getElementById("commandInput");
const executeBtn = document.getElementById("executeBtn");
const commandStatus = document.getElementById("commandStatus");
const laptopContainer = document.getElementById("laptopContainer");
const comparisonResult = document.getElementById("comparisonResult");
const historyContainer = document.getElementById("historyContainer");

const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const exportComparisonBtn = document.getElementById("exportComparisonBtn");
const printReportBtn = document.getElementById("printReportBtn");

const API_BASE = "http://localhost:5000";

// ==========================================
// COMMON HELPERS
// ==========================================

function formatINR(value) {
    return "₹" + Number(value).toLocaleString("en-IN");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

function setStatus(message) {
    commandStatus.textContent = message;
}

// ==========================================
// DISPLAY LAPTOPS
// ==========================================

function displayLaptops() {

    const pricedLaptops = laptops.filter(
        laptop => typeof laptop.price === "number"
    );

    const cheapestPrice = pricedLaptops.length
        ? Math.min(...pricedLaptops.map(laptop => laptop.price))
        : null;

    laptopContainer.innerHTML = laptops.map(laptop => {

        const isCheapest = laptop.price === cheapestPrice;

        return `
            <div class="laptop-card ${isCheapest ? "cheapest-card" : ""}">

                ${isCheapest
                    ? '<span class="cheapest-badge">🏆 LOWEST PRICE</span>'
                    : ""
                }

                <h3>${escapeHTML(laptop.name)}</h3>

                <p><strong>Brand:</strong> ${escapeHTML(laptop.brand)}</p>
                <p><strong>Processor:</strong> ${escapeHTML(laptop.processor)}</p>
                <p><strong>RAM:</strong> ${escapeHTML(laptop.ram)}</p>
                <p><strong>Storage:</strong> ${escapeHTML(laptop.storage)}</p>
                <p><strong>Price:</strong> ${formatINR(laptop.price)}</p>

            </div>
        `;

    }).join("");
}

// ==========================================
// COMPARE LAPTOPS
// ==========================================

function compareLaptops() {

    const specifications = [
        "brand",
        "processor",
        "ram",
        "storage",
        "display",
        "graphics",
        "battery",
        "price"
    ];

    const container = document.createElement("div");
    container.className = "laptop-card";

    const heading = document.createElement("h2");
    heading.textContent = "📊 Laptop Comparison";

    const table = document.createElement("table");

    const header = document.createElement("tr");

    ["Specification", ...laptops.map(item => item.name)]
        .forEach(label => {
            const th = document.createElement("th");
            th.textContent = label;
            header.appendChild(th);
        });

    table.appendChild(header);

    specifications.forEach(key => {

        const row = document.createElement("tr");

        const firstCell = document.createElement("td");
        firstCell.textContent = key.toUpperCase();
        row.appendChild(firstCell);

        laptops.forEach(laptop => {

            const cell = document.createElement("td");

            cell.textContent = key === "price"
                ? formatINR(laptop.price)
                : laptop[key] || "Not available";

            row.appendChild(cell);
        });

        table.appendChild(row);
    });

    container.append(heading, table);
    comparisonResult.replaceChildren(container);
}

// ==========================================
// FIND CHEAPEST LAPTOP
// ==========================================

function findCheapest() {

    const pricedLaptops = laptops.filter(
        laptop => typeof laptop.price === "number"
    );

    if (!pricedLaptops.length) {
        return "Laptop prices are unavailable.";
    }

    const cheapest = pricedLaptops.reduce(
        (a, b) => a.price < b.price ? a : b
    );

    const expensive = Math.max(
        ...pricedLaptops.map(item => item.price)
    );

    const card = document.createElement("div");
    card.className = "laptop-card";

    const heading = document.createElement("h2");
    heading.textContent = "🏆 Cheapest Laptop";

    const name = document.createElement("h3");
    name.textContent = cheapest.name;

    const price = document.createElement("p");
    price.textContent = "Price: " + formatINR(cheapest.price);

    const savings = document.createElement("p");
    savings.textContent =
        "Savings compared with the most expensive option: " +
        formatINR(expensive - cheapest.price);

    card.append(heading, name, price, savings);
    comparisonResult.replaceChildren(card);

    return `${cheapest.name} is the cheapest at ${formatINR(cheapest.price)}.`;
}

// ==========================================
// PRICE DIFFERENCE
// ==========================================

function comparePriceDifference() {

    const prices = laptops
        .filter(item => typeof item.price === "number")
        .map(item => item.price);

    if (!prices.length) {
        return "Laptop prices are unavailable.";
    }

    const lowest = Math.min(...prices);
    const highest = Math.max(...prices);

    const card = document.createElement("div");
    card.className = "laptop-card";

    const heading = document.createElement("h2");
    heading.textContent = "💰 Price Difference Analysis";

    const low = document.createElement("p");
    low.textContent = "Lowest Price: " + formatINR(lowest);

    const high = document.createElement("p");
    high.textContent = "Highest Price: " + formatINR(highest);

    const difference = document.createElement("h3");
    difference.textContent =
        "Price Difference: " + formatINR(highest - lowest);

    card.append(heading, low, high, difference);
    comparisonResult.replaceChildren(card);

    return "Price difference: " + formatINR(highest - lowest);
}

// ==========================================
// PROGRAMMING SUITABILITY
// ==========================================

function checkProgrammingSuitability() {

    const card = document.createElement("div");
    card.className = "laptop-card";

    const heading = document.createElement("h2");
    heading.textContent = "💻 Programming Suitability";

    const paragraph = document.createElement("p");

    paragraph.textContent =
        "Programming suitability can be evaluated using processor, " +
        "RAM, storage and workload requirements. All three demo laptops " +
        "have 16GB RAM. Verify actual specifications before purchasing.";

    card.append(heading, paragraph);
    comparisonResult.replaceChildren(card);

    return paragraph.textContent;
}

// ==========================================
// DETAILED REPORT
// ==========================================

function generateDetailedReport() {

    const sorted = [...laptops].sort(
        (a, b) => a.price - b.price
    );

    const cheapest = sorted[0];
    const expensive = sorted[sorted.length - 1];

    const container = document.createElement("div");
    container.className = "laptop-card";

    const heading = document.createElement("h2");
    heading.textContent = "📊 Detailed Laptop Comparison Report";

    container.appendChild(heading);

    laptops.forEach(laptop => {

        const item = document.createElement("div");
        item.className = "history-item";

        const title = document.createElement("h3");
        title.textContent = laptop.name;

        const details = document.createElement("p");

        details.textContent =
            `Brand: ${laptop.brand} | Processor: ${laptop.processor} | ` +
            `RAM: ${laptop.ram} | Storage: ${laptop.storage} | ` +
            `Display: ${laptop.display} | Price: ${formatINR(laptop.price)}`;

        item.append(title, details);
        container.appendChild(item);
    });

    const analysis = document.createElement("p");

    analysis.textContent =
        `Cheapest: ${cheapest.name}. Most expensive: ${expensive.name}. ` +
        `Price difference: ${formatINR(expensive.price - cheapest.price)}.`;

    const notice = document.createElement("p");

    notice.textContent =
        "Note: This report uses sample demonstration data. " +
        "Verify actual product specifications and prices.";

    container.append(analysis, notice);
    comparisonResult.replaceChildren(container);

    return "Detailed report generated.";
}

// ==========================================
// CSV EXPORT
// ==========================================

function escapeCSV(value) {
    return '"' + String(value ?? "").replace(/"/g, '""') + '"';
}

function exportLaptopComparison() {

    const headers = [
        "Laptop Name",
        "Brand",
        "Processor",
        "RAM",
        "Storage",
        "Display",
        "Graphics",
        "Battery",
        "Price (INR)"
    ];

    const rows = laptops.map(laptop => [
        laptop.name,
        laptop.brand,
        laptop.processor,
        laptop.ram,
        laptop.storage,
        laptop.display,
        laptop.graphics,
        laptop.battery,
        laptop.price
    ]);

    const csvContent = [
        headers.map(escapeCSV).join(","),
        ...rows.map(row => row.map(escapeCSV).join(","))
    ].join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const downloadURL = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = downloadURL;
    link.download = "WebIntentOS_Laptop_Comparison.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(downloadURL);

    setStatus("Laptop comparison CSV downloaded successfully.");

    addHistory(
        "Download Laptop Comparison",
        "CSV report downloaded successfully."
    );
}

// ==========================================
// PRINT / SAVE PDF
// ==========================================

function printLaptopReport() {

    const sorted = [...laptops].sort(
        (a, b) => a.price - b.price
    );

    const cheapest = sorted[0];
    const expensive = sorted[sorted.length - 1];

    const rows = laptops.map(laptop => `
        <tr>
            <td>${escapeHTML(laptop.name)}</td>
            <td>${escapeHTML(laptop.brand)}</td>
            <td>${escapeHTML(laptop.processor)}</td>
            <td>${escapeHTML(laptop.ram)}</td>
            <td>${escapeHTML(laptop.storage)}</td>
            <td>${formatINR(laptop.price)}</td>
        </tr>
    `).join("");

    const reportWindow = window.open(
        "",
        "_blank",
        "width=1000,height=800"
    );

    if (!reportWindow) {
        setStatus("Print window blocked. Please allow pop-ups.");
        return;
    }

    reportWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>WebIntentOS Comparison Report</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                    color: #222;
                }

                h1 {
                    color: #5541a8;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 25px;
                }

                th, td {
                    border: 1px solid #ccc;
                    padding: 12px;
                    text-align: left;
                }

                th {
                    background: #252b48;
                    color: white;
                }

                .notice {
                    margin-top: 25px;
                    padding: 15px;
                    background: #fff5df;
                }
            </style>
        </head>

        <body>
            <h1>WebIntentOS</h1>
            <h2>Laptop Comparison Report</h2>

            <p>Generated: ${escapeHTML(new Date().toLocaleString("en-IN"))}</p>

            <h3>Price Summary</h3>

            <p>Cheapest: ${escapeHTML(cheapest.name)} — ${formatINR(cheapest.price)}</p>

            <p>Most expensive: ${escapeHTML(expensive.name)} — ${formatINR(expensive.price)}</p>

            <p>Price difference: ${formatINR(expensive.price - cheapest.price)}</p>

            <table>
                <thead>
                    <tr>
                        <th>Laptop</th>
                        <th>Brand</th>
                        <th>Processor</th>
                        <th>RAM</th>
                        <th>Storage</th>
                        <th>Price</th>
                    </tr>
                </thead>

                <tbody>
                    ${rows}
                </tbody>
            </table>

            <div class="notice">
                Demo dataset notice: These are sample prices and specifications.
                Verify actual product details before purchasing.
            </div>

            <script>
                window.onload = function() {
                    window.focus();
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);

    reportWindow.document.close();

    setStatus("Print report opened. Select Save as PDF.");

    addHistory(
        "Print / Save PDF",
        "Laptop comparison report prepared."
    );
}

// ==========================================
// PERSISTENT EXECUTION HISTORY
// ==========================================

let executionCount = 0;

function getSavedHistory() {

    try {
        const history = JSON.parse(
            localStorage.getItem("webintentos_history") || "[]"
        );

        return Array.isArray(history) ? history : [];

    } catch (error) {
        console.error("History read error:", error);
        return [];
    }
}

function loadHistory() {

    const savedHistory = getSavedHistory();

    historyContainer.replaceChildren();

    if (savedHistory.length === 0) {

        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No commands executed yet.";

        historyContainer.appendChild(message);
        executionCount = 0;

        return;
    }

    executionCount = Math.max(
        0,
        ...savedHistory.map(item => Number(item.id) || 0)
    );

    savedHistory.forEach(item => {

        const historyItem = document.createElement("div");
        historyItem.className = "history-item";

        const heading = document.createElement("h3");
        heading.textContent = `Execution #${item.id}`;

        const command = document.createElement("p");
        command.textContent = "Command: " + item.command;

        const status = document.createElement("p");
        status.textContent = "Status: " + item.status;

        const time = document.createElement("p");
        time.textContent = "Time: " + item.time;

        const result = document.createElement("p");
        result.textContent = "Result: " + item.result;

        historyItem.append(heading, command, status, time, result);
        historyContainer.appendChild(historyItem);
    });
}

function addHistory(command, result, status = "Completed") {

    const savedHistory = getSavedHistory();

    executionCount = Math.max(
        executionCount,
        ...savedHistory.map(item => Number(item.id) || 0)
    );

    executionCount++;

    const plainResult = String(result ?? "")
        .replace(/<[^>]*>/g, " ")
        .trim();

    const historyItem = {
        id: executionCount,
        command,
        status,
        time: new Date().toLocaleString("en-IN"),
        result: plainResult.substring(0, 250)
    };

    savedHistory.unshift(historyItem);

    try {
        localStorage.setItem(
            "webintentos_history",
            JSON.stringify(savedHistory.slice(0, 50))
        );

        loadHistory();

    } catch (error) {
        console.error("History save error:", error);
    }
}

// ==========================================
// CLEAR HISTORY
// ==========================================

function clearHistory() {

    const savedHistory = getSavedHistory();

    if (!savedHistory.length) {
        setStatus("There is no execution history to clear.");
        return;
    }

    if (!confirm("Are you sure you want to clear all execution history?")) {
        setStatus("History clearing cancelled.");
        return;
    }

    localStorage.removeItem("webintentos_history");

    executionCount = 0;
    loadHistory();

    setStatus("Execution history cleared successfully.");
}

// ==========================================
// DISPLAY GEMINI RESPONSE
// ==========================================

function displayAIResponse(result) {

    const card = document.createElement("div");
    card.className = "laptop-card";

    const heading = document.createElement("h3");
    heading.textContent = "🤖 Gemini AI Response";

    const answer = document.createElement("div");
    answer.className = "ai-response-content";

    if (window.marked && window.DOMPurify) {

        answer.innerHTML = window.DOMPurify.sanitize(
            window.marked.parse(String(result ?? ""))
        );

    } else {
        answer.textContent = String(result ?? "");
    }

    card.append(heading, answer);
    comparisonResult.replaceChildren(card);
}

// ==========================================
// WORKFLOW EXECUTION RESULTS
// ==========================================

function renderWorkflowResults(data) {

    const container = document.createElement("div");
    container.className = "laptop-card";

    const heading = document.createElement("h2");
    heading.textContent = "⚡ Workflow Execution Results";

    const summary = document.createElement("p");
    summary.textContent =
        `${data.completedSteps} workflow step(s) completed successfully.`;

    container.append(heading, summary);

    (data.results || []).forEach(item => {

        const card = document.createElement("div");
        card.className = "history-item";

        const title = document.createElement("h3");
        title.textContent = item.action.replaceAll("_", " ");

        const status = document.createElement("p");
        status.textContent = "Status: " + item.status;

        card.append(title, status);

        if (item.action === "DISPLAY_COMPARISON") {

            const table = document.createElement("table");

            const header = document.createElement("tr");

            ["Laptop", "Brand", "Processor", "RAM", "Price"]
                .forEach(label => {

                    const th = document.createElement("th");
                    th.textContent = label;
                    header.appendChild(th);

                });

            table.appendChild(header);

            (item.result.laptops || []).forEach(laptop => {

                const row = document.createElement("tr");

                [
                    laptop.name,
                    laptop.brand,
                    laptop.processor,
                    laptop.ram,
                    formatINR(laptop.price)
                ].forEach(value => {

                    const cell = document.createElement("td");
                    cell.textContent = value ?? "Not available";
                    row.appendChild(cell);

                });

                table.appendChild(row);
            });

            card.appendChild(table);
        }

        else if (item.action === "FIND_CHEAPEST") {

            const paragraph = document.createElement("p");

            paragraph.textContent = item.result.cheapestLaptop
                ? `🏆 ${item.result.cheapestLaptop} — ${formatINR(item.result.price)}`
                : item.result.message || "No cheapest laptop available.";

            card.appendChild(paragraph);
        }

        else if (item.action === "SHOW_PRICE_DIFFERENCE") {

            const paragraph = document.createElement("p");

            paragraph.textContent =
                item.result.difference !== undefined
                    ? "Price difference: " + formatINR(item.result.difference)
                    : item.result.message || "Price difference unavailable.";

            card.appendChild(paragraph);
        }

        else {

            const paragraph = document.createElement("p");

            paragraph.textContent =
                item.result.message ||
                item.result.reportTitle ||
                "Action completed.";

            card.appendChild(paragraph);
        }

        container.appendChild(card);
    });

    // AUDIT TRAIL

    const auditHeading = document.createElement("h3");
    auditHeading.textContent = "📋 Execution Audit Trail";

    container.appendChild(auditHeading);

    (data.auditTrail || []).forEach(entry => {

        const line = document.createElement("p");

        line.textContent =
            `Step ${entry.stepId}: ${entry.action} | ` +
            `${entry.status} | Permission: ${entry.permission} | ` +
            `${entry.timestamp}`;

        container.appendChild(line);
    });

    comparisonResult.replaceChildren(container);
}

// ==========================================
// GEMINI FALLBACK
// ==========================================

async function askGemini(command) {

    const response = await fetch(`${API_BASE}/api/ask`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            command,
            laptops
        })

    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Gemini request failed.");
    }

    if (!data.answer) {
        throw new Error("Gemini returned an empty response.");
    }

    return data.answer;
}

// ==========================================
// MAIN COMMAND EXECUTION SYSTEM
// ==========================================

async function executeCommand() {

    const command = commandInput.value.trim();

    if (!command) {
        setStatus("Please enter a command first.");
        return;
    }

    executeBtn.disabled = true;

    setStatus("Understanding your intent...");

    comparisonResult.replaceChildren();

    try {

        // TOPIC 1: IDENTIFY USER INTENT

        const intentResponse = await fetch(
            `${API_BASE}/api/interpret`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({ command })
            }
        );

        const intentData = await intentResponse.json();

        if (!intentResponse.ok || !intentData.success) {
            throw new Error(
                intentData.error || "Intent recognition failed."
            );
        }

        const plan = intentData.plan;

        if (!plan) {
            throw new Error("Intent engine returned no execution plan.");
        }

        if (plan.needsClarification) {

            setStatus(
                plan.clarificationQuestion ||
                "Please clarify your request."
            );

            return;
        }

        // GEMINI FALLBACK FOR UNKNOWN INTENTS

        if (plan.intent === "unknown" || !plan.actions?.length) {

            setStatus("Asking Gemini AI...");

            const answer = await askGemini(command);

            displayAIResponse(answer);

            setStatus("Gemini response generated.");

            addHistory(command, answer);

            return;
        }

        // TOPIC 2: GENERATE WORKFLOW

        setStatus("Generating the best workflow...");

        const workflowResponse = await fetch(
            `${API_BASE}/api/workflow`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({ plan })
            }
        );

        const workflowData = await workflowResponse.json();

        if (!workflowResponse.ok || !workflowData.success) {
            throw new Error(
                workflowData.error || "Workflow generation failed."
            );
        }

        if (!Array.isArray(workflowData.workflow) ||
            workflowData.workflow.length === 0) {
            throw new Error("No workflow steps were generated.");
        }

        // TOPIC 3: EXECUTE WORKFLOW

        setStatus(
            `Executing ${workflowData.totalSteps} workflow steps...`
        );

        const executionResponse = await fetch(
            `${API_BASE}/api/execute`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    workflow: workflowData.workflow,
                    laptops
                })
            }
        );

        const executionData = await executionResponse.json();

        if (!executionResponse.ok || !executionData.success) {
            throw new Error(
                executionData.error || "Workflow execution failed."
            );
        }

        // DISPLAY EXECUTION RESULTS

        renderWorkflowResults(executionData);

        setStatus(
            `Success! ${executionData.completedSteps} action(s) executed.`
        );

        addHistory(
            command,
            `${executionData.completedSteps} workflow actions completed.`
        );

    } catch (error) {

        console.error("WebIntentOS Workflow Error:", error);

        setStatus("Workflow failed: " + error.message);

        comparisonResult.textContent =
            "Unable to complete workflow: " + error.message;

        addHistory(
            command,
            "Workflow failed: " + error.message,
            "Failed"
        );

    } finally {

        executeBtn.disabled = false;

    }
}

// ==========================================
// EXECUTE BUTTON
// ==========================================

executeBtn.addEventListener("click", executeCommand);

// ==========================================
// ENTER KEY SHORTCUT
// ==========================================

commandInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        executeCommand();
    }
});

// ==========================================
// QUICK COMMAND BUTTONS
// ==========================================

document.querySelectorAll(".suggestion").forEach(button => {

    button.addEventListener("click", function() {

        commandInput.value = this.dataset.command;

        executeCommand();

    });
});

// ==========================================
// CSV DOWNLOAD BUTTON
// ==========================================

if (exportComparisonBtn) {

    exportComparisonBtn.addEventListener(
        "click",
        exportLaptopComparison
    );

}

// ==========================================
// PDF PRINT BUTTON
// ==========================================

if (printReportBtn) {

    printReportBtn.addEventListener(
        "click",
        printLaptopReport
    );

}

// ==========================================
// CLEAR HISTORY BUTTON
// ==========================================

if (clearHistoryBtn) {

    clearHistoryBtn.addEventListener(
        "click",
        clearHistory
    );

}

// ==========================================
// INITIALIZE APPLICATION
// ==========================================

displayLaptops();

loadHistory();

console.log("WebIntentOS initialized successfully.");

console.log("Three laptop demo records loaded.");

// ==========================================
// TEST BACKEND CONNECTION
// ==========================================

async function testBackendConnection() {

    try {

        const response = await fetch(`${API_BASE}/`);

        const data = await response.json();

        if (!response.ok) {
            throw new Error("Backend returned an error.");
        }

        console.log("Backend Connected:", data.message);

    } catch (error) {

        console.error("Backend Connection Failed:", error);

        setStatus(
            "Backend is not connected. Please start the server."
        );

    }
}

testBackendConnection();
