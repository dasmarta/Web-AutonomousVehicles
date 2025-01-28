function currencyOptions() {
    const url = `https://api.currencyapi.com/v3/latest?apikey=cur_live_zymfVtr5W17rT9h14gXXAo6xPJ1Xj4FpCbw8c6YS`;

    const allowedCurrencies = ['USD', 'EUR', 'GBP', 'AUD', 'SEK', 'GIP', 'CHF', 'CAD'];

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.data) {
                const currencies = Object.keys(data.data).filter(currency => 
                    allowedCurrencies.includes(currency));
                const fromCurrencySelect = document.querySelector('#from_currency');
                const toCurrencySelect = document.querySelector('#to_currency');

                currencies.forEach(currency => {
                    const option = `<option value="${currency}">${currency}</option>`;
                    fromCurrencySelect.innerHTML += option;
                    toCurrencySelect.innerHTML += option;
                });
            } 
        })
}

function convert() {
    const fromCurrency = document.querySelector('#from_currency').value;
    const toCurrency = document.querySelector('#to_currency').value;
    const amount = parseFloat(document.getElementById('start_value').value);
    const resultDiv = document.getElementById('result');

    if (isNaN(amount) || amount <= 0) {
        resultDiv.innerHTML = "Please enter a valid amount.";
        return;
    }

    const url = `https://api.currencyapi.com/v3/latest?apikey=cur_live_zymfVtr5W17rT9h14gXXAo6xPJ1Xj4FpCbw8c6YS`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.data) {
                const rates = data.data;
                const rate = rates[toCurrency].value / rates[fromCurrency].value;
                const convertedAmount = (amount * rate).toFixed(2);
                resultDiv.innerHTML = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
            }
        })
}

document.addEventListener('DOMContentLoaded', currencyOptions);// kada se str ucita valute se popune

function switchCurrency() {
    const fromCurrency = document.getElementById('from_currency');
    const toCurrency = document.getElementById('to_currency');
    const tempValue = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = tempValue;
}

function navigateTesla(){
    window.location.href="brands.html#id1";
}

function navigateMercedes(){
    window.location.href="brands.html#id2";
}

function navigateWaymo(){
    window.location.href="brands.html#id3";
}