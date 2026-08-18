const BASE_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swapIcon = document.querySelector(".swap-icon");

// 1. Populate Dropdowns & Add Event Listeners
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  // Currency select change hone par Flag AUR Rate dono update honge
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
    updateExchangeRate();
  });
}

// 2. Update Flag Function
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  if (img) {
    img.src = newSrc;
  }
};

// 3. Update Exchange Rate Function
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  msg.innerText = "Getting rate...";

  try {
    const fromCode = fromCurr.value.toLowerCase();
    const toCode = toCurr.value.toLowerCase();
    const URL = `${BASE_URL}/${fromCode}.json`;

    let response = await fetch(URL);
    let data = await response.json();

    let rate = data[fromCode][toCode];

    // Decimal points 2 digits tak limit kiye (.toFixed)
    let finalAmount = (amtVal * rate).toFixed(2);

    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    msg.innerText = "Error fetching exchange rate!";
  }
};

// 4. Swap Currencies Feature
if (swapIcon) {
  swapIcon.addEventListener("click", () => {
    let tempVal = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = tempVal;

    updateFlag(fromCurr);
    updateFlag(toCurr);
    updateExchangeRate();
  });
}

// 5. Button & Window Events
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});

// 6. Dark Mode Toggle
const themeToggle = document.querySelector("#theme-toggle");
if (themeToggle) {
  const themeIcon = themeToggle.querySelector("i");

  const applyTheme = (isDark) => {
    document.body.classList.toggle("dark-mode", isDark);
    if (themeIcon) {
      themeIcon.classList.toggle("fa-moon", !isDark);
      themeIcon.classList.toggle("fa-sun", isDark);
    }
  };

  let isDarkMode = false;
  applyTheme(isDarkMode);

  themeToggle.addEventListener("click", () => {
    isDarkMode = !isDarkMode;
    applyTheme(isDarkMode);
  });
}

// 7. About Modal Functionality (👈 Naya Code Add Kiya Gaya)
const aboutBtn = document.querySelector("#about-btn");
const aboutModal = document.querySelector("#about-modal");
const closeBtn = document.querySelector(".close-btn");

if (aboutBtn && aboutModal && closeBtn) {
  // Open modal
  aboutBtn.addEventListener("click", (e) => {
    e.preventDefault();
    aboutModal.style.display = "flex";
  });

  // Close modal with 'X'
  closeBtn.addEventListener("click", () => {
    aboutModal.style.display = "none";
  });

  // Close modal when clicking outside the box
  window.addEventListener("click", (e) => {
    if (e.target === aboutModal) {
      aboutModal.style.display = "none";
    }
  });
}
