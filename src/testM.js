const ventas  = require('./datos.js');


function filtrar(list){
    return list.filter(venta => "cali" === venta.ciudad.trim().toLowerCase())
}

function filtrarF(list){
    const ciudades =[] 
    let i = 0;
    for (const venta of list){
    if("cali" === venta.ciudad.trim().toLowerCase()){
        ciudades[i] = venta
        i += 1
    }
    
    }
    return ciudades
}

function total (list) {
    return list.reduce((total,venta) => total += venta.cantidad * venta.precio, 0)
}
//caja  fof     acc   objeto           funcion       = return


console.log(filtrarF(ventas));
//console.log(filtrar(ventas));
//console.log(total(ventas));