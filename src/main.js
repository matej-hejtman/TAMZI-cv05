const $ = (selector) => document.querySelector(selector);

const primary = "#ecc412"
const wrong = "#ff0000"

const urlInput = $('.url');
const loginInput = $('.login');
const data = $('.recievedData');
const secret = $('.decodedSecret');
const msg = $('.finalMessage');
const getBtn = $('.getCode');
const sendBtn = $('.sendCode');
const img = $('.image');

const loginRegEx = /^([a-z]{3}|[A-Z]{3})[0-9]{4}$/;

const toggleDisabledButtons = () => {
    getBtn.disabled = !getBtn.disabled
    sendBtn.disabled = !sendBtn.disabled;
}

const plane = $('.plane');
const tick = $('.tick');
const circle = $('.circle');
const path = $('.path');
const envelope = $('.envelope');

const SVGdefault = () => {
    plane.style.display = 'none';
    tick.style.display = 'none';
    circle.style.display = 'none';
    path.style.display = 'none';
    envelope.style.display = 'none';
    circle.style.fill = primary
}

const SVGFormOk = () => {
    SVGdefault()
    envelope.style.display = 'block';
}

const SVGSecret = () => {
    SVGFormOk()
    plane.style.display = 'block';
    path.style.display = 'block';
}

const SVGDone = () => {
    SVGSecret();
    circle.style.display = 'block';
    tick.style.display = 'block'
}

const SVGeErr = () => {
    SVGDone();
    tick.style.display = 'none'
    path.style.display = 'none'
    circle.style.fill = wrong
}

urlInput.addEventListener('input', () => {
    const login = loginInput.value;
    if (urlInput.value.length > 0 && loginRegEx.test(login)) {
        SVGFormOk();
    } else {
        SVGdefault();
    }
})

loginInput.addEventListener('input', () => {
    const login = loginInput.value;
    if (urlInput.value.length > 0 && loginRegEx.test(login)) {
        SVGFormOk();
    } else {
        SVGdefault();
    }
})

getBtn.addEventListener('click', async () => {

    msg.value = "";

    if (!getBtn.disabled) {
        const url = urlInput.value;
        const login = loginInput.value;
        const timeStamp = Date.now();

        if(!loginRegEx.test(login)) {
            msg.value = "[ALERT] Invalid Login";
            loginInput.value = "";
            loginInput.placeholder = "Enter VALID Login, such as: ABC0123";
            SVGeErr();
            return;
        }

        try {
            const response = await fetch(`${url}?user=${login}&timestamp=${timeStamp}`);
    
            if(response.ok) {
                const text = await response.text();    
                data.value = text;
                secret.value = atob(text);
                toggleDisabledButtons();
                SVGSecret();
            } else {
                msg.value = "[ERR] " + response.status + ' ' + text;
                SVGeErr();
            }
        } catch(err) {
            msg.value = "[ERR] " + err.message + ' Check if you have valid URL.';
            SVGeErr();
        }
    }
})


sendBtn.addEventListener('click', async () => {

    if(!sendBtn.disabled) {
        const url = urlInput.value;
        const token = data.value;
    
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer ' + token
            }
        });
    
        const result = await response.text()
        msg.value = result;
        
        SVGDone();
        toggleDisabledButtons();
    }
})

SVGFormOk();
