function formatarCEP(campo) {
    const v = campo.value.replace(/\D/g, "").substring(0, 8);
    campo.value = v.replace(/^(\d{5})(\d)/, "$1-$2");
}

function mascaraCNPJ(campo) {
    let v = campo.value.replace(/\D/g, "").substring(0, 14);
    v = v.replace(/^(\d{2})(\d)/, "$1.$2");
    v = v.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
    v = v.replace(/\.(\d{3})(\d)/, ".$1/$2");
    v = v.replace(/(\d{4})(\d)/, "$1-$2");
    campo.value = v;
}