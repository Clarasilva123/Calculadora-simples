 function adição() {
        var tn1 = window.document.getElementById('txtn1')
        var tn2 = window.document.getElementById('txtn2')
        var res = window.document.getElementById('res')
        var n1 = Number(tn1.value)
        var n2 = Number(tn2.value)
        var resultado = n1 + n2
        res.innerHTML = `A adição é <strong>${resultado}</strong>`
}

function subtrair() {
        var sn1 = window.document.getElementById('txtn1')
        var sn2 = window.document.getElementById('txtn2')
        var res = window.document.getElementById('res')
        var s1 = Number (sn1.value)
        var s2 = Number (sn2.value)
        var resultado = s1 - s2 
        res.innerHTML =  `A subtração é <strong>${resultado}</strong>`
}
 function multiplicar() {
        var mn1 = window.document.getElementById('txtn1')
        var mn2 = window.document.getElementById('txtn2')
        var res = window.document.getElementById('res')
        var m1 = Number (mn1.value)
        var m2 = Number (mn2.value)
        var resultado = m1 * m2 
        res.innerHTML = `A multiplicação é <strong>${resultado}</strong>`
 }

 function dividir() {
        var dn1 = window.document.getElementById('txtn1')
        var dn2 = window.document.getElementById('txtn2')
        var res = window.document.getElementById('res')
        var d1 = Number (dn1.value)
        var d2 = Number (dn2.value)
        var resultado = d1 / d2 
        res.innerHTML = `A divisão é <strong>${resultado}</strong>`
         if (d2 === 0) {
            res.innerHTML = `<strong>Erro:</strong> não é possível dividir por zero!`
        } else {
            var resultado = d1 / d2 
            res.innerHTML = `A divisão é <strong>${resultado}</strong>`
        }
 }