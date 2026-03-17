import { sakkozok } from "./adat.js";

export function megjelenit(
    adat={nev,nemzetiseg,gyozelmek_szama},tablazat){
    tablazat.innerHTML+=`
    
            <tr>
                <th>${adat.nev}</th>
                <th>${adat.nemzetiseg}</th>
                <th>${adat.gyozelmek_szama}</th>
            </tr>
        
    `;
        console.log(adat.nev)
}
export function tobbmegjelenit(sakkozok=[],tablazatelem){
    console.log("uhv")
    for(let i =0;i<sakkozok.length;i++){
        megjelenit(sakkozok[i],tablazatelem)
    }
    
}
export function gombok(lista,szuloelem){
    let nevno=document.getElementById("nevno")
    let nevcsok=document.getElementById("nevcsok")

    nevno.addEventListener("click", function(){
        console.log(this.id);
        lista.sort(function(a,b){
            return a.nev-b.nev?-1:+1;
        })
        szuloelem.innerHTML = "";
        tobbmegjelenit(lista,szuloelem)
});
    

}