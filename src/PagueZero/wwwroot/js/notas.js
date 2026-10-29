(function () {
    var campoToken = document.querySelector('input[name="__RequestVerificationToken"]');
    var token = campoToken ? campoToken.value : '';

    function pedir(url, metodo, corpo) {
        var opcoes = { method: metodo, headers: { 'RequestVerificationToken': token } };

        if (corpo) {
            opcoes.headers['Content-Type'] = 'application/json';
            opcoes.body = JSON.stringify(corpo);
        }

        return fetch(url, opcoes).then(function (resposta) {
            if (!resposta.ok) throw new Error('erro');
            return resposta.json();
        });
    }

    function forcar(elemento, estilos) {
        if (!elemento) return;

        for (var nome in estilos) {
            elemento.style.setProperty(nome, estilos[nome], 'important');
        }
    }

    function liberarCartao(campo) {
        var cartao = campo.closest('.card-anotacao');
        if (!cartao) return;

        cartao.classList.add('aberto');
        cartao.classList.remove('expandido');

        forcar(cartao, { 'pointer-events': 'auto' });

        forcar(campo, {
            'display': 'block',
            'visibility': 'visible',
            'opacity': '1',
            'pointer-events': 'auto',
            'flex': '1 1 auto',
            'height': 'auto',
            'max-height': 'none',
            'min-height': '0',
            'width': '100%',
            'position': 'static',
            'transform': 'none',
            'z-index': '2'
        });

        forcar(cartao.querySelector('.anotacao-expandir'), {
            'display': 'flex',
            'visibility': 'visible',
            'opacity': '1',
            'pointer-events': 'auto',
            'z-index': '3'
        });
    }

    function iniciarCartao() {
        var campo = document.getElementById('notaMenuCampo');
        var cartao = campo.closest('.card-anotacao');

        if (cartao && cartao.classList.contains('pz-notas-aberta')) return;

        var atual = { id: 0, titulo: '' };
        var tempo = null;
        var fila = Promise.resolve();

        liberarCartao(campo);
        campo.disabled = true;

        pedir('/Notas/Listar', 'GET').then(function (lista) {
            if (lista.length > 0) {
                atual.id = lista[0].id;
                atual.titulo = lista[0].titulo || '';
                campo.value = lista[0].texto || '';
            }
            campo.disabled = false;
        }).catch(function () {
            campo.disabled = false;
        });

        cartao.addEventListener('click', function (e) {
            if (e.target.closest('.anotacao-expandir')) return;
            campo.focus();
        });

        campo.addEventListener('input', function () {
            clearTimeout(tempo);

            tempo = setTimeout(function () {
                var texto = campo.value;

                fila = fila.then(function () {
                    return pedir('/Notas/Salvar', 'POST', { id: atual.id, titulo: atual.titulo, texto: texto })
                        .then(function (r) { atual.id = r.id; });
                }).catch(function () { });
            }, 700);
        });
    }

    function iniciarPagina() {
        var lista = document.getElementById('notasLista');
        var busca = document.getElementById('notasBusca');
        var botaoNova = document.getElementById('notasNova');
        var botaoExcluir = document.getElementById('notasExcluir');
        var campoTitulo = document.getElementById('notaTitulo');
        var campoTexto = document.getElementById('notaTexto');
        var vazio = document.getElementById('notasVazio');
        var editor = document.querySelector('.pz-nt-editor');

        var notas = [];
        var atual = { id: 0 };
        var tempo = null;
        var fila = Promise.resolve();

        function dataCurta(valor) {
            return new Date(valor).toLocaleDateString('pt-BR');
        }

        function nomeDaNota(n) {
            if (n.titulo && n.titulo.trim()) return n.titulo;
            var linha = (n.texto || '').trim().split('\n')[0];
            return linha || 'Sem título';
        }

        function atualizarVazio() {
            var temConteudo = campoTitulo.value !== '' || campoTexto.value !== '';
            vazio.classList.toggle('d-none', temConteudo);
        }

        function desenhar() {
            var termo = busca.value.trim().toLowerCase();
            var achou = 0;

            lista.innerHTML = '';

            notas.forEach(function (n) {
                var alvo = ((n.titulo || '') + ' ' + (n.texto || '')).toLowerCase();
                if (termo && alvo.indexOf(termo) === -1) return;

                achou++;

                var item = document.createElement('button');
                item.type = 'button';
                item.className = 'pz-nt-item' + (n.id === atual.id ? ' ativo' : '');

                var nome = document.createElement('strong');
                nome.textContent = nomeDaNota(n);

                var previa = document.createElement('span');
                previa.textContent = (n.texto || '').replace(/\s+/g, ' ').trim().slice(0, 80);

                var data = document.createElement('small');
                data.textContent = dataCurta(n.dataAtualizacao);

                item.appendChild(nome);
                item.appendChild(previa);
                item.appendChild(data);

                item.addEventListener('click', function () {
                    abrir(n.id);
                });

                lista.appendChild(item);
            });

            if (achou === 0) {
                var aviso = document.createElement('p');
                aviso.className = 'pz-nt-sem';
                aviso.textContent = termo ? 'Nenhuma nota encontrada.' : 'Nenhuma nota ainda.';
                lista.appendChild(aviso);
            }
        }

        function salvar() {
            tempo = null;

            var sessao = atual;
            var titulo = campoTitulo.value;
            var texto = campoTexto.value;

            if (sessao.id === 0 && titulo === '' && texto === '') return;

            fila = fila.then(function () {
                return pedir('/Notas/Salvar', 'POST', { id: sessao.id, titulo: titulo, texto: texto })
                    .then(function (r) {
                        sessao.id = r.id;

                        var existente = notas.filter(function (n) { return n.id === r.id; })[0];

                        if (!existente) {
                            existente = { id: r.id };
                            notas.unshift(existente);
                        }

                        existente.titulo = titulo;
                        existente.texto = texto;
                        existente.dataAtualizacao = r.dataAtualizacao;

                        notas.sort(function (a, b) {
                            return new Date(b.dataAtualizacao) - new Date(a.dataAtualizacao);
                        });

                        desenhar();
                    });
            }).catch(function () { });
        }

        function salvarAgora() {
            if (tempo) {
                clearTimeout(tempo);
                salvar();
            }
        }

        function agendar() {
            atualizarVazio();
            clearTimeout(tempo);
            tempo = setTimeout(salvar, 600);
        }

        function abrir(id) {
            salvarAgora();

            var nota = notas.filter(function (n) { return n.id === id; })[0];
            if (!nota) return;

            atual = { id: nota.id };
            campoTitulo.value = nota.titulo || '';
            campoTexto.value = nota.texto || '';

            atualizarVazio();
            desenhar();
        }

        function nova() {
            salvarAgora();

            atual = { id: 0 };
            campoTitulo.value = '';
            campoTexto.value = '';

            atualizarVazio();
            desenhar();
            campoTitulo.focus();
        }

        campoTitulo.disabled = false;
        campoTitulo.readOnly = false;
        campoTexto.disabled = false;
        campoTexto.readOnly = false;

        editor.addEventListener('click', function (e) {
            if (e.target.closest('input, textarea, button')) return;
            campoTexto.focus();
        });

        campoTitulo.addEventListener('input', agendar);
        campoTexto.addEventListener('input', agendar);
        busca.addEventListener('input', desenhar);
        botaoNova.addEventListener('click', nova);

        botaoExcluir.addEventListener('click', function () {
            if (atual.id === 0) {
                nova();
                return;
            }

            if (!confirm('Excluir esta nota?')) return;

            var id = atual.id;

            clearTimeout(tempo);
            tempo = null;

            fila = fila.then(function () {
                return pedir('/Notas/Excluir?id=' + id, 'POST').then(function () {
                    notas = notas.filter(function (n) { return n.id !== id; });

                    if (notas.length > 0) {
                        abrir(notas[0].id);
                    } else {
                        nova();
                    }
                });
            }).catch(function () { });
        });

        pedir('/Notas/Listar', 'GET').then(function (resposta) {
            notas = resposta;

            if (notas.length > 0) {
                abrir(notas[0].id);
            } else {
                desenhar();
                atualizarVazio();
            }
        }).catch(function () {
            desenhar();
            atualizarVazio();
        });
    }

    var pagina = document.getElementById('notasPagina');
    var campoMenu = document.getElementById('notaMenuCampo');

    if (campoMenu) {
        iniciarCartao();
    }

    if (pagina) {
        iniciarPagina();
    }
})();