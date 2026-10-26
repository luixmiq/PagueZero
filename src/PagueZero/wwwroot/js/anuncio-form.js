(function () {
    var texto = document.getElementById('validadeTexto');
    var oculto = document.getElementById('DataVencimento');
    var calendario = document.getElementById('validadeCalendario');
    var botaoCalendario = document.getElementById('botaoCalendario');
    var selo = document.getElementById('seloVencimento');
    var fotoInput = document.getElementById('fotoInput');
    var fotoBox = document.getElementById('fotoBox');

    function dois(numero) {
        return numero < 10 ? '0' + numero : String(numero);
    }

    function aplicarMascara() {
        var numeros = texto.value.replace(/\D/g, '').slice(0, 8);
        var formatado = numeros;

        if (numeros.length > 4) {
            formatado = numeros.slice(0, 2) + '/' + numeros.slice(2, 4) + '/' + numeros.slice(4);
        } else if (numeros.length > 2) {
            formatado = numeros.slice(0, 2) + '/' + numeros.slice(2);
        }

        texto.value = formatado;
    }

    function lerData() {
        var numeros = texto.value.replace(/\D/g, '');

        if (numeros.length !== 6 && numeros.length !== 8) {
            return null;
        }

        var dia = parseInt(numeros.slice(0, 2), 10);
        var mes = parseInt(numeros.slice(2, 4), 10);
        var ano = parseInt(numeros.slice(4), 10);

        if (numeros.length === 6) {
            ano = 2000 + ano;
        }

        var data = new Date(ano, mes - 1, dia);

        if (data.getFullYear() !== ano || data.getMonth() !== mes - 1 || data.getDate() !== dia) {
            return null;
        }

        return data;
    }

    function atualizar() {
        var data = lerData();

        if (!data) {
            oculto.value = '';
            selo.className = 'd-none';
            return;
        }

        oculto.value = data.getFullYear() + '-' + dois(data.getMonth() + 1) + '-' + dois(data.getDate());

        var hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        var dias = Math.round((data - hoje) / 86400000);
        var cor = dias <= 5 ? 'danger' : dias <= 10 ? 'warning' : 'success';
        var mensagem = 'Vence em ' + dias + ' dias';

        if (dias < 0) {
            mensagem = 'Vencido';
        } else if (dias === 0) {
            mensagem = 'Vence hoje';
        } else if (dias === 1) {
            mensagem = 'Vence amanhã';
        }

        selo.textContent = mensagem;
        selo.className = 'badge rounded-pill text-bg-' + cor + ' mb-3';
    }

    if (texto && oculto) {
        var amanha = new Date();
        amanha.setDate(amanha.getDate() + 1);
        calendario.min = amanha.getFullYear() + '-' + dois(amanha.getMonth() + 1) + '-' + dois(amanha.getDate());

        texto.addEventListener('input', function () {
            aplicarMascara();
            atualizar();
        });

        botaoCalendario.addEventListener('click', function () {
            if (calendario.showPicker) {
                calendario.showPicker();
            } else {
                calendario.click();
            }
        });

        calendario.addEventListener('change', function () {
            if (!calendario.value) {
                return;
            }

            var partes = calendario.value.split('-');
            texto.value = partes[2] + '/' + partes[1] + '/' + partes[0].slice(2);
            atualizar();
        });

        atualizar();
    }

    if (fotoInput && fotoBox) {
        fotoInput.addEventListener('change', function () {
            var arquivo = fotoInput.files[0];

            if (!arquivo) {
                return;
            }

            Array.from(fotoBox.children).forEach(function (filho) {
                if (filho !== fotoInput) {
                    filho.classList.add('d-none');
                }
            });

            fotoBox.style.backgroundImage = 'url(' + URL.createObjectURL(arquivo) + ')';
            fotoBox.style.backgroundSize = 'cover';
            fotoBox.style.backgroundPosition = 'center';
        });
    }
})();