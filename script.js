// InvoiceBlink - invoice editor logic

document.addEventListener('DOMContentLoaded', () => {
  const invoiceForm = document.getElementById('invoiceForm');
  const itemsContainer = document.getElementById('itemsContainer');
  const addItemBtn = document.getElementById('addItemBtn');
  const previewSender = document.getElementById('previewSender');
  const previewClient = document.getElementById('previewClient');
  const previewItems = document.getElementById('previewItems');
  const subtotalEl = document.getElementById('subtotal');
  const taxAmountEl = document.getElementById('taxAmount');
  const totalEl = document.getElementById('total');
  const previewNotes = document.getElementById('previewNotes');
  const downloadPdfBtn = document.getElementById('downloadPdfBtn');
  const printBtn = document.getElementById('printBtn');

  // Initialize with one empty item
  function createItemRow(index) {
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('item-row');
    itemDiv.dataset.index = index;

    const nameLabel = document.createElement('label');
    nameLabel.textContent = `Item Name`;
    nameLabel.setAttribute('for', `itemName_${index}`);

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.id = `itemName_${index}`;
    nameInput.name = `itemName_${index}`;
    nameInput.setAttribute('aria-label', `Item name ${index + 1}`);

    const qtyLabel = document.createElement('label');
    qtyLabel.textContent = 'Qty';
    qtyLabel.setAttribute('for', `itemQty_${index}`);

    const qtyInput = document.createElement('input');
    qtyInput.type = 'number';
    qtyInput.min = '0';
    qtyInput.step = '1';
    qtyInput.value = '';
    qtyInput.id = `itemQty_${index}`;
    qtyInput.name = `itemQty_${index}`;
    qtyInput.setAttribute('aria-label', `Quantity for item ${index + 1}`);

    const priceLabel = document.createElement('label');
    priceLabel.textContent = 'Price';
    priceLabel.setAttribute('for', `itemPrice_${index}`);

    const priceInput = document.createElement('input');
    priceInput.type = 'number';
    priceInput.min = '0';
    priceInput.step = '0.01';
    priceInput.value = '';
    priceInput.id = `itemPrice_${index}`;
    priceInput.name = `itemPrice_${index}`;
    priceInput.setAttribute('aria-label', `Price for item ${index + 1}`);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn-secondary';
    removeBtn.textContent = 'Remove';
    removeBtn.setAttribute('aria-label', `Remove item ${index + 1}`);
    removeBtn.addEventListener('click', () => {
      itemsContainer.removeChild(itemDiv);
      refreshItems();
      updatePreview();
    });

    // Layout inputs inside itemDiv
    itemDiv.appendChild(nameLabel);
    itemDiv.appendChild(nameInput);
    itemDiv.appendChild(qtyLabel);
    itemDiv.appendChild(qtyInput);
    itemDiv.appendChild(priceLabel);
    itemDiv.appendChild(priceInput);
    itemDiv.appendChild(removeBtn);

    // Attach input event listeners for live update
    [nameInput, qtyInput, priceInput].forEach(input => {
      input.addEventListener('input', () => {
        updatePreview();
      });
    });

    return itemDiv;
  }

  // Add initial item row
  let itemCount = 0;
  function addItem() {
    const itemRow = createItemRow(itemCount);
    itemsContainer.appendChild(itemRow);
    itemCount++;
  }

  // Refresh inputs ids and labels after remove to keep indexing sequential
  function refreshItems() {
    const children = Array.from(itemsContainer.children);
    children.forEach((itemDiv, index) => {
      itemDiv.dataset.index = index;
      const inputs = itemDiv.querySelectorAll('input');
      const labels = itemDiv.querySelectorAll('label');
      if(labels[0]) labels[0].setAttribute('for', `itemName_${index}`);
      if(inputs[0]) {
        inputs[0].id = `itemName_${index}`;
        inputs[0].name = `itemName_${index}`;
        inputs[0].setAttribute('aria-label', `Item name ${index + 1}`);
      }
      if(labels[1]) labels[1].setAttribute('for', `itemQty_${index}`);
      if(inputs[1]) {
        inputs[1].id = `itemQty_${index}`;
        inputs[1].name = `itemQty_${index}`;
        inputs[1].setAttribute('aria-label', `Quantity for item ${index + 1}`);
      }
      if(labels[2]) labels[2].setAttribute('for', `itemPrice_${index}`);
      if(inputs[2]) {
        inputs[2].id = `itemPrice_${index}`;
        inputs[2].name = `itemPrice_${index}`;
        inputs[2].setAttribute('aria-label', `Price for item ${index + 1}`);
      }
      const removeBtn = itemDiv.querySelector('button');
      if(removeBtn) {
        removeBtn.setAttribute('aria-label', `Remove item ${index + 1}`);
      }
    });
    itemCount = children.length;
  }

  // Update preview pane
  function updatePreview() {
    // Update sender and client address previews
    previewSender.textContent = invoiceForm.senderName.value.trim() + "\n" + invoiceForm.senderAddress.value.trim();
    previewClient.textContent = invoiceForm.clientName.value.trim() + "\n" + invoiceForm.clientAddress.value.trim();

    // Update notes
    previewNotes.textContent = invoiceForm.notes.value.trim();

    // Clear previous items in preview table
    previewItems.innerHTML = '';

    let subtotal = 0;
    // Gather items from form inputs
    const items = [];
    const children = Array.from(itemsContainer.children);
    children.forEach((itemDiv) => {
      const index = itemDiv.dataset.index;
      const name = invoiceForm[`itemName_${index}`]?.value.trim() || '';
      const qtyRaw = invoiceForm[`itemQty_${index}`]?.value;
      const qty = qtyRaw ? parseFloat(qtyRaw) : 0;
      const priceRaw = invoiceForm[`itemPrice_${index}`]?.value;
      const price = priceRaw ? parseFloat(priceRaw) : 0;

      if (name && qty > 0 && price > 0) {
        const total = qty * price;
        subtotal += total;

        items.push({name, qty, price, total});
      }
    });

    // Build preview rows
    items.forEach((item, i) => {
      const tr = document.createElement('tr');

      const tdName = document.createElement('td');
      tdName.textContent = item.name;
      tr.appendChild(tdName);

      const tdQty = document.createElement('td');
      tdQty.textContent = item.qty;
      tr.appendChild(tdQty);

      const tdPrice = document.createElement('td');
      tdPrice.textContent = `$${item.price.toFixed(2)}`;
      tr.appendChild(tdPrice);

      const tdTotal = document.createElement('td');
      tdTotal.textContent = `$${item.total.toFixed(2)}`;
      tr.appendChild(tdTotal);

      const tdRemove = document.createElement('td');
      const removeBtn = document.createElement('button');
      removeBtn.className = 'btn-secondary';
      removeBtn.textContent = 'Remove';
      removeBtn.setAttribute('aria-label', `Remove item ${i + 1}`);
      removeBtn.addEventListener('click', () => {
        // Remove item from form
        const toRemove = Array.from(itemsContainer.children).find(div => div.dataset.index == i);
        if (toRemove) {
          itemsContainer.removeChild(toRemove);
          refreshItems();
          updatePreview();
        }
      });
      tdRemove.appendChild(removeBtn);
      tr.appendChild(tdRemove);

      previewItems.appendChild(tr);
    });

    // Calculate tax and total
    const taxRateRaw = invoiceForm.taxRate.value;
    const taxRate = taxRateRaw ? parseFloat(taxRateRaw) : 0;
    const taxAmount = subtotal * (taxRate / 100);
    const total = subtotal + taxAmount;

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    taxAmountEl.textContent = `$${taxAmount.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;
  }

  // Download PDF placeholder (will just print invoice preview for now)
  function downloadPDF() {
    window.print();
  }

  // Print invoice preview
  function printInvoice() {
    window.print();
  }

  // Initial setup
  addItem();
  updatePreview();

  // Event listeners
  addItemBtn.addEventListener('click', () => {
    addItem();
    updatePreview();
  });

  invoiceForm.addEventListener('input', () => {
    updatePreview();
  });

  downloadPdfBtn.addEventListener('click', (e) => {
    e.preventDefault();
    downloadPDF();
  });

  printBtn.addEventListener('click', (e) => {
    e.preventDefault();
    printInvoice();
  });

  // Scroll jump buttons handlers
  const jumpEditorBtn = document.getElementById('jumpEditor');
  if (jumpEditorBtn) {
    jumpEditorBtn.addEventListener('click', () => {
      document.getElementById('editor').scrollIntoView({behavior: 'smooth'});
    });
  }
  const createBtn = document.getElementById('createBtn');
  if (createBtn) {
    createBtn.addEventListener('click', () => {
      document.getElementById('editor').scrollIntoView({behavior: 'smooth'});
    });
  }
});
