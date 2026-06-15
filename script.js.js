// Invoice Number
document.getElementById("invoiceNo").innerText =
"INV" + Math.floor(Math.random() * 100000);

// Current Date
document.getElementById("date").innerHTML =
new Date().toLocaleDateString("en-IN");

// Add Product Row
function addRow() {

    let table = document.getElementById("billTable");

    let row = table.insertRow(-1);

    row.innerHTML = `
        <td><input type="text" class="product"></td>
        <td><input type="number" class="qty"></td>
        <td><input type="number" class="rate"></td>
        <td><input type="number" class="amount" readonly></td>
        <td><input type="number" class="itemGst" readonly></td>
        <td><input type="number" class="total" readonly></td>
    `;
}

// Calculate Bill
function calculate() {

    let qtys = document.querySelectorAll(".qty");
    let rates = document.querySelectorAll(".rate");
    let amounts = document.querySelectorAll(".amount");
    let itemGsts = document.querySelectorAll(".itemGst");
    let totals = document.querySelectorAll(".total");

    let totalGST = 0;
    let grandTotal = 0;

    for (let i = 0; i < qtys.length; i++) {

        let qty = Number(qtys[i].value) || 0;
        let rate = Number(rates[i].value) || 0;

        let amount = qty * rate;
        let gst = amount * 0.18;
        let lineTotal = amount + gst;

        amounts[i].value = amount.toFixed(2);
        itemGsts[i].value = gst.toFixed(2);
        totals[i].value = lineTotal.toFixed(2);

        totalGST += gst;
        grandTotal += lineTotal;
    }

    document.getElementById("gst").innerText =
    totalGST.toFixed(2);

    document.getElementById("grandTotal").innerText =
    grandTotal.toFixed(2);
}

// Download PDF
function downloadPDF() {

    const invoice =
    document.getElementById("invoice");

    html2pdf()
        .set({
            margin: 10,
            filename:
            "Invoice-" +
            document.getElementById("invoiceNo").innerText +
            ".pdf",

            image: {
                type: 'jpeg',
                quality: 1
            },

            html2canvas: {
                scale: 2
            },

            jsPDF: {
                unit: 'mm',
                format: 'a4',
                orientation: 'portrait'
            }
        })
        .from(invoice)
        .save();
}